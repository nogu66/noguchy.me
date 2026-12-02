import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import type { AstroConfig } from "astro";

type Frontmatter = Record<string, unknown>;

interface MarkdownProcessor {
  render(
    content: string,
    options: { frontmatter: Frontmatter; fileURL: URL }
  ): Promise<{
    code: string;
    metadata: {
      headings: unknown[];
      localImagePaths: string[];
      remoteImagePaths: string[];
      frontmatter: Frontmatter;
    };
  }>;
}

interface MarkdownRemark {
  createMarkdownProcessor(options: unknown): Promise<MarkdownProcessor>;
  parseFrontmatter(
    source: string,
    options: { frontmatter: "empty-with-spaces" }
  ): {
    frontmatter: Frontmatter;
    content: string;
  };
}

/**
 * Astro 本体が依存している @astrojs/markdown-remark をそのまま使う。
 * 設定ファイルの読み込みが終わると動的 import が使えなくなるため、先に読み込む。
 */
const fromAstro = createRequire(
  createRequire(import.meta.url).resolve("astro/package.json")
);
const { createMarkdownProcessor, parseFrontmatter }: MarkdownRemark =
  await import(
    /* @vite-ignore */
    pathToFileURL(fromAstro.resolve("@astrojs/markdown-remark")).href
  );

/**
 * 本番の content layer（astro/dist/vite-plugin-markdown/content-entry-type.js）と
 * 同じ手順・同じ設定で Markdown を HTML にする。記法の再実装はしない。
 */
export async function createRenderer(config: AstroConfig) {
  const processor = await createMarkdownProcessor({
    image: config.image,
    ...config.markdown,
  });

  return {
    parse(source: string) {
      const { frontmatter, content } = parseFrontmatter(source, {
        frontmatter: "empty-with-spaces",
      });
      return { frontmatter, body: content.trim() };
    },
    async render(body: string, frontmatter: Frontmatter, filePath: string) {
      const { code, metadata } = await processor.render(body, {
        frontmatter,
        fileURL: pathToFileURL(filePath),
      });
      return {
        html: code,
        metadata: {
          ...metadata,
          imagePaths: metadata.localImagePaths.concat(
            metadata.remoteImagePaths
          ),
        },
      };
    },
  };
}
