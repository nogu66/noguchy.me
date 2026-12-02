#!/usr/bin/env node
/* eslint-disable no-console */
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { createServer } from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { dev } from "astro";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const host = "127.0.0.1";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    port: { type: "string", short: "p", default: "4325" },
    "no-open": { type: "boolean", default: false },
    help: { type: "boolean", short: "h", default: false },
  },
});

if (values.help) {
  console.log(`使い方: pnpm editor [記事名] [--port 4325] [--no-open]

  pnpm editor                        一覧から記事を選んで編集する
  pnpm editor noguchy-me-tech-stack  記事を直接開く`);
  process.exit(0);
}

const port = Number(values.port);
if (!Number.isInteger(port) || port < 1 || port > 65535)
  fail("ポート番号が不正です。");

const name = positionals[0] && path.basename(positionals[0], ".md");
if (name && !existsSync(path.join(root, "src/content/blog", `${name}.md`)))
  fail(`記事が見つかりません: ${name}`);

const url = `http://${host}:${port}/__editor/${
  name ? `?post=${encodeURIComponent(`${name}.md`)}` : ""
}`;

if (!(await isFree(port)))
  fail(
    `ポート ${port} は使用中です。すでに起動している場合は ${url} を開いてください。\n別のポートで起動: pnpm editor --port ${port + 1}`
  );

// 編集中の表示をアクセス解析に送らない
process.env.PUBLIC_GOOGLE_ANALYTICS_ID = "";

const server = await dev({
  root,
  configFile: "astro.editor.config.ts",
  logLevel: "error",
  server: { host, port },
});

console.log(`\n  記事エディタ  ${url}\n  終了: Ctrl+C\n`);
if (!values["no-open"]) openBrowser(url);

for (const signal of ["SIGINT", "SIGTERM"])
  process.once(signal, async () => {
    await server.stop();
    process.exit(0);
  });

function fail(message) {
  console.error(message);
  process.exit(1);
}

function isFree(port) {
  return new Promise(resolve => {
    const probe = createServer()
      .once("error", () => resolve(false))
      .once("listening", () => probe.close(() => resolve(true)))
      .listen(port, host);
  });
}

function openBrowser(target) {
  const command = { darwin: "open", win32: "explorer" }[process.platform];
  spawn(command ?? "xdg-open", [target], { stdio: "ignore", detached: true })
    .on("error", () => {})
    .unref();
}
