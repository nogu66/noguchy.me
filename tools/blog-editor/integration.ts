import { readFile } from "node:fs/promises";
import type { IncomingMessage, ServerResponse } from "node:http";
import { fileURLToPath } from "node:url";
import type { AstroConfig, AstroIntegration } from "astro";
import { format as prettier, resolveConfig } from "prettier";
import type { ViteDevServer } from "vite";
import { __clearCache as clearOgpCache } from "../../src/plugins/remark-zenn-embed.mjs";
import { putDraft } from "./drafts";
import { EDITOR_HOST, isLoopback, PREVIEW_HOST, rejectReason } from "./guard";
import { createImageStore, IMAGE_LIMIT } from "./images";
import { createRenderer } from "./renderer";
import { createPostStore, EditorError } from "./store";

const BASE = "/__editor";
const BODY_LIMIT = 4 * 1024 * 1024;

type Json = Record<string, unknown>;
type Renderer = Awaited<ReturnType<typeof createRenderer>>;

/** `pnpm editor` 専用。本番の astro.config.ts からは参照しない */
export default function blogEditor(): AstroIntegration {
  let config: AstroConfig;

  return {
    name: "blog-editor",
    hooks: {
      "astro:config:setup"({ command, injectRoute }) {
        if (command !== "dev")
          throw new Error("記事エディタは開発サーバー専用です（pnpm editor）");
        injectRoute({
          pattern: `${BASE}/preview/[key]`,
          entrypoint: fileURLToPath(new URL("preview.astro", import.meta.url)),
          prerender: false,
        });
      },
      "astro:config:done"(options) {
        config = options.config;
      },
      async "astro:server:setup"({ server, logger }) {
        ignoreFullReload(server);
        const handle = await createHandler(config, server);
        server.middlewares.use((req, res, next) => {
          handle(req, res, next).catch(error => {
            const expected = error instanceof EditorError;
            if (!expected) logger.error(String(error?.stack ?? error));
            sendJson(res, expected ? error.status : 500, {
              error: expected
                ? error.message
                : `処理に失敗しました: ${error?.message ?? error}`,
            });
          });
        });
      },
    },
  };
}

/**
 * 記事を保存すると Astro が全ページに再読み込みを指示する。プレビューは
 * エディタが更新するので、編集中の画面が飛ばないようにここで止める。
 */
function ignoreFullReload(server: ViteDevServer) {
  const send = server.ws.send.bind(server.ws) as (...args: unknown[]) => void;
  server.ws.send = (...args: unknown[]) => {
    const [payload] = args as [{ type?: string } | string];
    if (typeof payload === "object" && payload.type === "full-reload") return;
    send(...args);
  };
}

async function createHandler(config: AstroConfig, server: ViteDevServer) {
  const store = createPostStore(fileURLToPath(config.root));
  const images = createImageStore(fileURLToPath(config.root));
  const renderer = await createRenderer(config);
  const page = new URL("index.html", import.meta.url);

  async function api(req: IncomingMessage, url: URL): Promise<Json | Json[]> {
    switch (`${req.method} ${url.pathname.slice(`${BASE}/api`.length)}`) {
      case "GET /posts":
        return (await store.list()).map(post => summarize(renderer, post));

      case "GET /post":
        return { ...(await store.read(url.searchParams.get("id"))) };

      case "POST /posts":
        return { ...(await store.create((await readJson(req)).name)) };

      case "PUT /post": {
        const input = await readJson(req);
        const source = requireString(input.source);
        const problems = await check(renderer, server, source);
        if (problems.length)
          throw new EditorError(
            `記事情報に問題があるため保存していません。\n${problems.join("\n")}`,
            422
          );
        const file = await store.resolveFile(input.id);
        const saved = await store.save({
          id: input.id,
          revision: input.revision,
          source:
            input.format === true ? await formatPost(file, source) : source,
        });
        return { ...saved };
      }

      case "POST /images": {
        const post = url.searchParams.get("post");
        // 記事が実在し、編集してよい場所にあることを確かめる
        await store.read(post);
        return images.save({
          post: post!,
          name: url.searchParams.get("name"),
          format: url.searchParams.get("format") ?? undefined,
          data: await readBody(
            req,
            IMAGE_LIMIT,
            "画像は20MB以内にしてください。"
          ),
        });
      }

      case "POST /render":
        return render(await readJson(req));

      case "POST /refresh":
        clearOgpCache();
        return {};
    }
    throw new EditorError("見つかりません。", 404);
  }

  async function render(input: Json) {
    const id = requireString(input.id);
    const source = requireString(input.source);
    const file = await store.resolveFile(id);
    let parsed;
    try {
      parsed = renderer.parse(source);
    } catch (error) {
      return { problems: [yamlProblem(error)] };
    }
    const { data, problems } = await validate(server, parsed.frontmatter);
    const { html, metadata } = await renderer.render(
      parsed.body,
      parsed.frontmatter,
      file
    );
    const key = putDraft({
      filePath: store.relativePath(id),
      fallbackId: id.replace(/\.md$/, ""),
      data,
      html,
      metadata,
    });
    return {
      problems,
      key,
      html,
      // 本文以外（タイトル・日付・タグ・KaTeX の CSS）が変わったら読み込み直す
      head: JSON.stringify([data, metadata.frontmatter.hasMath]),
    };
  }

  return async (
    req: IncomingMessage,
    res: ServerResponse,
    next: () => void
  ) => {
    const url = new URL(req.url ?? "/", `http://${EDITOR_HOST}`);
    const inEditor =
      url.pathname === BASE || url.pathname.startsWith(`${BASE}/`);

    if (!isLoopback(req)) {
      res.statusCode = 403;
      return void res.end("Forbidden");
    }
    if (!inEditor) return next();

    const port = req.socket.localPort;
    if (url.pathname.startsWith(`${BASE}/api/`)) {
      const reason = rejectReason(req);
      if (reason) throw new EditorError(reason, 403);
      return sendJson(res, 200, await api(req, url));
    }
    if (url.pathname.startsWith(`${BASE}/preview/`)) {
      if (req.headers.host !== `${PREVIEW_HOST}:${port}`)
        throw new EditorError("プレビューは localhost で開きます。", 403);
      return next();
    }
    if (url.pathname !== `${BASE}/` && url.pathname !== BASE) return next();
    if (req.headers.host !== `${EDITOR_HOST}:${port}`) {
      res.writeHead(302, {
        location: `http://${EDITOR_HOST}:${port}${BASE}/${url.search}`,
      });
      return void res.end();
    }
    res.writeHead(200, {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      "x-frame-options": "DENY",
    });
    res.end(await readFile(page));
  };
}

function summarize(
  renderer: Renderer,
  post: { id: string; source: string; revision: string }
): Json {
  const base = { id: post.id, revision: post.revision };
  try {
    const { frontmatter } = renderer.parse(post.source);
    const date = new Date(frontmatter.pubDatetime as string);
    return {
      ...base,
      title: String(frontmatter.title ?? ""),
      published: frontmatter.published === true,
      date: Number.isNaN(date.getTime()) ? null : date.toISOString(),
    };
  } catch {
    return { ...base, title: "", published: false, date: null };
  }
}

async function check(
  renderer: Renderer,
  server: ViteDevServer,
  source: string
) {
  if (!/^﻿?---\r?\n[\s\S]*?\n---(\r?\n|$)/.test(source))
    return ["先頭の記事情報（--- で囲まれた部分）がありません。"];
  try {
    const { frontmatter } = renderer.parse(source);
    return (await validate(server, frontmatter)).problems;
  } catch (error) {
    return [yamlProblem(error)];
  }
}

/** src/content.config.ts のスキーマをそのまま使って記事情報を検査する */
async function validate(server: ViteDevServer, frontmatter: Json) {
  const { collections } = await server.ssrLoadModule("/src/content.config.ts");
  const { z } = await server.ssrLoadModule("astro:content");
  const schema = collections.blog.schema({ image: () => z.string() });
  const result = schema.safeParse(frontmatter);
  if (result.success)
    return { data: result.data as Json, problems: [] as string[] };
  const problems = result.error.issues.map(
    (issue: { path: string[]; message: string }) =>
      `${issue.path.join(".") || "記事情報"}: ${issue.message}`
  ) as string[];
  // 書きかけでも本文は見えるよう、欠けた項目だけ仮の値で補う
  const data = {
    author: "",
    ...frontmatter,
    title: String(frontmatter.title ?? ""),
    description: String(frontmatter.description ?? ""),
    pubDatetime:
      frontmatter.pubDatetime instanceof Date
        ? frontmatter.pubDatetime
        : new Date(0),
    modDatetime:
      frontmatter.modDatetime instanceof Date
        ? frontmatter.modDatetime
        : undefined,
    tags: Array.isArray(frontmatter.tags) ? frontmatter.tags.map(String) : [],
  };
  return { data: data as Json, problems };
}

function yamlProblem(error: unknown) {
  return `記事情報の YAML を読み取れません: ${
    String((error as Error).message).split("\n")[0]
  }`;
}

/** CI の format:check と同じ設定で整形する。整形できなければ元のまま返す */
async function formatPost(file: string, source: string) {
  try {
    return await prettier(source, {
      ...(await resolveConfig(file)),
      parser: "markdown",
    });
  } catch {
    return source;
  }
}

function requireString(value: unknown) {
  if (typeof value !== "string")
    throw new EditorError("送信内容を読み取れません。");
  return value;
}

async function readBody(req: IncomingMessage, limit: number, message: string) {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) throw new EditorError(message, 413);
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

async function readJson(req: IncomingMessage): Promise<Json> {
  const body = await readBody(req, BODY_LIMIT, "記事が大きすぎます。");
  try {
    const value = JSON.parse(body.toString("utf8"));
    if (value && typeof value === "object" && !Array.isArray(value))
      return value;
  } catch {
    // 下でまとめて扱う
  }
  throw new EditorError("送信内容を読み取れません。");
}

function sendJson(res: ServerResponse, status: number, body: unknown) {
  if (res.headersSent) return;
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
  });
  res.end(JSON.stringify(body));
}
