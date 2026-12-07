import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { mkdir, mkdtemp, readdir, rm, symlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import sharp from "sharp";
import { createImageStore } from "./images";

let root: string;
let store: ReturnType<typeof createImageStore>;
const png = (width: number) =>
  sharp({
    create: { width, height: 10, channels: 3, background: "#3366ff" },
  })
    .png()
    .toBuffer();

beforeEach(async () => {
  root = await mkdtemp(path.join(tmpdir(), "noguchy-blog-images-"));
  store = createImageStore(root);
});
afterEach(() => rm(root, { recursive: true, force: true }));

describe("画像の保存", () => {
  it("WebP にして public/images/<記事名>/ に置き、URL を返す", async () => {
    const saved = await store.save({
      post: "my-post.md",
      name: "shot",
      data: await png(3000),
    });
    expect(saved).toEqual({ url: "/images/my-post/shot.webp", name: "shot" });
    const file = path.join(root, "public/images/my-post/shot.webp");
    const meta = await sharp(file).metadata();
    expect(meta.format).toBe("webp");
    expect(meta.width).toBe(2000);
  });

  it.each([
    ["png", "png"],
    ["jpg", "jpeg"],
  ])("%s を選ぶとその形式で保存する", async (format, expected) => {
    const saved = await store.save({
      post: "a.md",
      name: "shot",
      format,
      data: await png(20),
    });
    expect(saved.url).toBe(`/images/a/shot.${format}`);
    const meta = await sharp(
      path.join(root, `public/images/a/shot.${format}`)
    ).metadata();
    expect(meta.format).toBe(expected);
  });

  it("知らない形式は拒否する", async () => {
    await expect(
      store.save({
        post: "a.md",
        name: "x",
        format: "bmp",
        data: await png(20),
      })
    ).rejects.toThrow("形式");
  });

  it("同じ名前があれば上書きせず番号を付ける", async () => {
    const data = await png(20);
    await store.save({ post: "a.md", name: "shot", data });
    const second = await store.save({ post: "a.md", name: "shot", data });
    expect(second.url).toBe("/images/a/shot-2.webp");
    expect(await readdir(path.join(root, "public/images/a"))).toHaveLength(2);
  });

  it.each(["../x", "Shot", "a/b", "", "日本語"])(
    "不正な名前 %s は拒否する",
    async name => {
      await expect(
        store.save({ post: "a.md", name, data: await png(20) })
      ).rejects.toThrow();
    }
  );

  it("画像でないものは拒否する", async () => {
    await expect(
      store.save({ post: "a.md", name: "x", data: Buffer.from("hello") })
    ).rejects.toThrow("読み取れない画像");
  });

  it("シンボリックリンクの先には書き込まない", async () => {
    await mkdir(path.join(root, "public/images"), { recursive: true });
    await symlink(tmpdir(), path.join(root, "public/images/a"));
    await expect(
      store.save({ post: "a.md", name: "x", data: await png(20) })
    ).rejects.toThrow("シンボリックリンク");
  });
});
