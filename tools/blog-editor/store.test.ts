import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  rm,
  symlink,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { createPostStore, revisionOf } from "./store";

const POST = '---\ntitle: "記事"\n---\n\n本文\n';
let root: string;
let blog: string;
let store: ReturnType<typeof createPostStore>;

beforeEach(async () => {
  root = await mkdtemp(path.join(tmpdir(), "noguchy-blog-editor-"));
  blog = path.join(root, "src/content/blog");
  await mkdir(blog, { recursive: true });
  await mkdir(path.join(root, "templates"));
  await writeFile(
    path.join(root, "templates/blog-template.md"),
    '---\ntitle: ""\npubDatetime: {{DATETIME}}\n---\n'
  );
  await writeFile(path.join(blog, "post.md"), POST);
  store = createPostStore(root);
});
afterEach(() => rm(root, { recursive: true, force: true }));

describe("保存", () => {
  it("送った内容をそのまま書き込み、一時ファイルを残さない", async () => {
    const source = POST.replace("本文", "書き換え").replaceAll("\n", "\r\n");
    const saved = await store.save({
      id: "post.md",
      source,
      revision: revisionOf(POST),
    });
    expect(saved.revision).toBe(revisionOf(source));
    expect(await readFile(path.join(blog, "post.md"), "utf8")).toBe(source);
    expect(await readdir(blog)).toEqual(["post.md"]);
  });

  it("外部で更新された記事は上書きしない", async () => {
    await writeFile(path.join(blog, "post.md"), "外部の内容");
    await expect(
      store.save({ id: "post.md", source: "x", revision: revisionOf(POST) })
    ).rejects.toMatchObject({ status: 409 });
    expect(await readFile(path.join(blog, "post.md"), "utf8")).toBe(
      "外部の内容"
    );
  });

  it("同時に送られた古い内容は、先の保存を上書きしない", async () => {
    const revision = revisionOf(POST);
    const results = await Promise.allSettled([
      store.save({ id: "post.md", source: "A", revision }),
      store.save({ id: "post.md", source: "B", revision }),
    ]);
    expect(results.map(result => result.status)).toEqual([
      "fulfilled",
      "rejected",
    ]);
    expect(await readFile(path.join(blog, "post.md"), "utf8")).toBe("A");
  });

  it("リビジョンなし・空の内容・削除された記事は保存しない", async () => {
    const revision = revisionOf(POST);
    for (const [input, status] of [
      [{ id: "post.md", source: "x", revision: undefined }, 409],
      [{ id: "post.md", source: " \n", revision }, 400],
      [{ id: "gone.md", source: "x", revision }, 404],
    ] as const)
      await expect(store.save(input)).rejects.toMatchObject({ status });
    expect(await readFile(path.join(blog, "post.md"), "utf8")).toBe(POST);
  });
});

describe("書き込み先の制限", () => {
  it.each([
    "../news/a.md",
    "../../../package.json",
    "/etc/hosts.md",
    "a/../../news/a.md",
    "./post.md",
    "a//b.md",
    ".hidden.md",
    "..\\news\\a.md",
    "post.txt",
    "post.md\0.md",
    "",
    null,
    ["post.md"],
  ])("%j を拒否する", async id => {
    await expect(store.read(id)).rejects.toMatchObject({ status: 400 });
    await expect(
      store.save({ id, source: "x", revision: revisionOf(POST) })
    ).rejects.toMatchObject({ status: 400 });
  });

  it("シンボリックリンクをたどって外へ書き込まない", async () => {
    const outside = path.join(root, "outside");
    await mkdir(outside);
    await writeFile(path.join(outside, "secret.md"), POST);
    await symlink(outside, path.join(blog, "dir"));
    await symlink(path.join(outside, "secret.md"), path.join(blog, "link.md"));
    for (const id of ["dir/secret.md", "link.md"])
      await expect(
        store.save({ id, source: "x", revision: revisionOf(POST) })
      ).rejects.toMatchObject({ status: 403 });
    expect(await readFile(path.join(outside, "secret.md"), "utf8")).toBe(POST);
    expect((await store.list()).map(post => post.id)).toEqual(["post.md"]);
  });
});

describe("一覧と新規作成", () => {
  it("下線で始まる記事とサブフォルダーの記事も並べる", async () => {
    await mkdir(path.join(blog, "2026"));
    await writeFile(path.join(blog, "2026/日本語 記事.md"), POST);
    await writeFile(path.join(blog, "_draft.md"), POST);
    await writeFile(path.join(blog, "image.png"), "");
    const ids = (await store.list()).map(post => post.id);
    expect(ids.sort()).toEqual(["2026/日本語 記事.md", "_draft.md", "post.md"]);
  });

  it("UTF-8 でないファイルは開かない", async () => {
    await writeFile(path.join(blog, "sjis.md"), Buffer.from([0x83, 0x65]));
    await expect(store.read("sjis.md")).rejects.toMatchObject({ status: 400 });
    expect(await store.list()).toHaveLength(1);
  });

  it("テンプレートから作り、既存の記事は上書きしない", async () => {
    const post = await store.create("new-post");
    expect(post.source).toMatch(/pubDatetime: \d{4}-\d\d-\d\dT/);
    await expect(store.create("post")).rejects.toMatchObject({ status: 409 });
    for (const name of ["../a", "A", "a/b", "", undefined])
      await expect(store.create(name)).rejects.toMatchObject({ status: 400 });
    expect((await readdir(blog)).sort()).toEqual(["new-post.md", "post.md"]);
    expect(await readFile(path.join(blog, "post.md"), "utf8")).toBe(POST);
  });
});
