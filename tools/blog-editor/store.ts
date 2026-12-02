import path from "node:path";
import { createHash, randomUUID } from "node:crypto";
import {
  chmod,
  link,
  lstat,
  readFile,
  readdir,
  rename,
  rm,
  stat,
  writeFile,
} from "node:fs/promises";

/** 画面にそのまま表示してよいエラー */
export class EditorError extends Error {
  constructor(
    message: string,
    readonly status = 400
  ) {
    super(message);
  }
}

export interface PostFile {
  id: string;
  source: string;
  revision: string;
}

const BLOG_DIR = "src/content/blog";
const TEMPLATE = "templates/blog-template.md";
const SEGMENT = /^[\p{L}\p{N}_][\p{L}\p{N}._ -]*$/u;

const errorCode = (error: unknown) => (error as NodeJS.ErrnoException).code;

/** 記事ファイルの読み書き。`src/content/blog/` の外には一切書き込まない */
export function createPostStore(root: string) {
  const blogDir = path.join(root, BLOG_DIR);
  let queue: Promise<unknown> = Promise.resolve();

  function serial<T>(task: () => Promise<T>): Promise<T> {
    const result = queue.then(task);
    queue = result.catch(() => {});
    return result;
  }

  async function resolveFile(id: unknown): Promise<string> {
    if (
      typeof id !== "string" ||
      id.length > 200 ||
      !id.endsWith(".md") ||
      !id
        .split("/")
        .every(part => SEGMENT.test(part) && Buffer.byteLength(part) <= 200)
    ) {
      throw new EditorError("記事のファイル名が不正です。");
    }
    const file = path.join(blogDir, id);
    if (!file.startsWith(blogDir + path.sep))
      throw new EditorError("記事フォルダーの外は編集できません。", 403);

    // 途中のディレクトリも含め、シンボリックリンク経由で外へ出ることを防ぐ
    let current = root;
    for (const part of path.relative(root, file).split(path.sep)) {
      current = path.join(current, part);
      try {
        if ((await lstat(current)).isSymbolicLink())
          throw new EditorError("シンボリックリンクは編集できません。", 403);
      } catch (error) {
        if (errorCode(error) !== "ENOENT") throw error;
      }
    }
    return file;
  }

  async function load(id: unknown): Promise<PostFile & { file: string }> {
    const file = await resolveFile(id);
    try {
      const bytes = await readFile(file);
      const source = bytes.toString("utf8");
      // UTF-8 でないファイルを読み書きすると内容が化けるため、開かない
      if (!Buffer.from(source, "utf8").equals(bytes))
        throw new EditorError("UTF-8 ではないファイルは編集できません。");
      return { id: id as string, source, revision: revisionOf(source), file };
    } catch (error) {
      if (["ENOENT", "ENOTDIR", "EISDIR"].includes(errorCode(error) ?? ""))
        throw new EditorError("記事が見つかりません。", 404);
      throw error;
    }
  }

  async function read(id: unknown): Promise<PostFile> {
    const { source, revision } = await load(id);
    return { id: id as string, source, revision };
  }

  async function list(): Promise<PostFile[]> {
    const posts: PostFile[] = [];
    async function walk(prefix: string) {
      const dir = path.join(blogDir, prefix);
      for (const entry of await readdir(dir, { withFileTypes: true })) {
        const id = `${prefix}${entry.name}`;
        if (entry.name.startsWith(".")) continue;
        if (entry.isDirectory()) await walk(`${id}/`);
        else if (entry.isFile() && id.endsWith(".md")) {
          // 開けないファイルが 1 つあっても一覧は出す
          try {
            posts.push(await read(id));
          } catch (error) {
            if (!(error instanceof EditorError)) throw error;
          }
        }
      }
    }
    await walk("");
    return posts;
  }

  /**
   * `revision` は編集を始めた時点の内容のハッシュ。ディスク上の内容と
   * 一致しなければ、外部で更新されたとみなして書き込まない。
   */
  function save(input: { id: unknown; source: unknown; revision: unknown }) {
    return serial(async (): Promise<PostFile> => {
      if (typeof input.source !== "string" || !input.source.trim())
        throw new EditorError("空の内容は保存できません。");
      const source = input.source;
      const current = await load(input.id);
      if (current.revision !== input.revision) throw conflict();
      if (current.source === source)
        return { id: current.id, source, revision: current.revision };

      // `.md` で終わらない名前にして、書きかけを Astro に拾わせない
      const temporary = `${current.file}.${randomUUID()}.tmp`;
      try {
        await writeFile(temporary, source, { flag: "wx" });
        await chmod(temporary, (await stat(current.file)).mode);
        // 書き出している間に外部で更新されていないかを置き換えの直前に確かめる
        if ((await load(input.id)).revision !== input.revision)
          throw conflict();
        await rename(temporary, current.file);
      } finally {
        await rm(temporary, { force: true });
      }
      return { id: current.id, source, revision: revisionOf(source) };
    });
  }

  /** `pnpm new-post` と同じテンプレートから新しい記事を作る */
  function create(name: unknown) {
    return serial(async (): Promise<PostFile> => {
      if (typeof name !== "string" || !/^[a-z0-9][a-z0-9-]*$/.test(name))
        throw new EditorError(
          "ファイル名は半角の英小文字・数字・ハイフンで入力してください。"
        );
      const id = `${name}.md`;
      const file = await resolveFile(id);
      const template = await readFile(path.join(root, TEMPLATE), "utf8");
      const source = template.replaceAll(
        "{{DATETIME}}",
        new Date().toISOString()
      );
      const temporary = `${file}.${randomUUID()}.tmp`;
      try {
        await writeFile(temporary, source, { flag: "wx" });
        // link は既存ファイルがあると失敗するので、上書きが起きない
        await link(temporary, file);
      } catch (error) {
        if (errorCode(error) === "EEXIST")
          throw new EditorError("同じ名前の記事がすでにあります。", 409);
        throw error;
      } finally {
        await rm(temporary, { force: true });
      }
      return { id, source, revision: revisionOf(source) };
    });
  }

  return {
    list,
    read,
    save,
    create,
    resolveFile,
    relativePath: (id: string) => `${BLOG_DIR}/${id}`,
  };
}

export function revisionOf(source: string) {
  return createHash("sha256").update(source).digest("hex");
}

function conflict() {
  return new EditorError(
    "この記事はエディタの外で更新されています。保存していません。",
    409
  );
}
