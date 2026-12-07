import path from "node:path";
import { lstat, mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { EditorError } from "./store";

export const IMAGE_LIMIT = 20 * 1024 * 1024;
export const IMAGE_NAME = /^[a-z0-9][a-z0-9-]{0,79}$/;
const MAX_WIDTH = 2000;

/** 保存できる形式と拡張子。先頭が既定 */
export const IMAGE_FORMATS = ["webp", "png", "jpg"] as const;
export type ImageFormat = (typeof IMAGE_FORMATS)[number];
const IMAGES_DIR = "public/images";

const errorCode = (error: unknown) => (error as NodeJS.ErrnoException).code;

/**
 * 記事に貼った画像を WebP・PNG・JPEG にして `public/images/<記事名>/` に置く。
 * `public/images/` の外には書き込まない。
 */
export function createImageStore(root: string) {
  const imagesDir = path.join(root, IMAGES_DIR);

  async function save(input: {
    post: string;
    name: unknown;
    format?: unknown;
    data: Buffer;
  }) {
    const format = input.format ?? "webp";
    if (!IMAGE_FORMATS.includes(format as ImageFormat))
      throw new EditorError(
        "画像の形式は WebP・PNG・JPEG から選んでください。"
      );
    if (typeof input.name !== "string" || !IMAGE_NAME.test(input.name))
      throw new EditorError(
        "画像の名前は半角の英小文字・数字・ハイフンで入力してください。"
      );
    if (input.data.length > IMAGE_LIMIT)
      throw new EditorError("画像は20MB以内にしてください。", 413);

    const dir = path.join(imagesDir, input.post.replace(/\.md$/, ""));
    if (!dir.startsWith(imagesDir + path.sep))
      throw new EditorError("画像フォルダーの外には保存できません。", 403);
    await refuseSymlinks(dir);

    const converted = await convert(input.data, format as ImageFormat);
    await mkdir(dir, { recursive: true });
    // 同じ名前があれば -2, -3 … を付ける（既存の画像は上書きしない）
    for (let n = 1; n < 100; n++) {
      const name = n === 1 ? input.name : `${input.name}-${n}`;
      try {
        await writeFile(path.join(dir, `${name}.${format}`), converted, {
          flag: "wx",
        });
      } catch (error) {
        if (errorCode(error) === "EEXIST") continue;
        throw error;
      }
      const url = `/${path.relative(path.join(root, "public"), dir).split(path.sep).join("/")}/${name}.${format}`;
      return { url, name };
    }
    throw new EditorError(
      "同じ名前の画像が多すぎます。別の名前にしてください。",
      409
    );
  }

  async function refuseSymlinks(dir: string) {
    let current = root;
    for (const part of path.relative(root, dir).split(path.sep)) {
      current = path.join(current, part);
      try {
        if ((await lstat(current)).isSymbolicLink())
          throw new EditorError("シンボリックリンクには保存できません。", 403);
      } catch (error) {
        if (errorCode(error) !== "ENOENT") throw error;
      }
    }
  }

  return { save };
}

async function convert(data: Buffer, to: ImageFormat) {
  try {
    // 動きを保てるのは WebP だけ。ほかは 1 コマ目を使う
    const image = sharp(data, {
      animated: to === "webp",
      limitInputPixels: 60_000_000,
    });
    const { format } = await image.metadata();
    if (
      !["png", "jpeg", "webp", "gif", "avif", "heif", "tiff"].includes(
        format ?? ""
      )
    )
      throw new Error(format);
    const resized = image
      .rotate()
      .resize({ width: MAX_WIDTH, withoutEnlargement: true });
    if (to === "png")
      return await resized.png({ compressionLevel: 9 }).toBuffer();
    if (to === "jpg")
      // JPEG は透過できないので白で埋める
      return await resized
        .flatten({ background: "#ffffff" })
        .jpeg({ quality: 85, mozjpeg: true })
        .toBuffer();
    return await resized.webp({ quality: 85 }).toBuffer();
  } catch {
    throw new EditorError(
      "読み取れない画像です。PNG・JPEG・WebP などの画像を貼り付けてください。"
    );
  }
}
