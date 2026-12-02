import { mergeConfig } from "astro/config";
import baseConfig from "./astro.config";
import blogEditor from "./tools/blog-editor/integration";

// 記事エディタ（pnpm editor）専用。本番と同じ astro.config.ts を土台にし、
// エディタの機能だけを足す。本番ビルドはこのファイルを読み込まない。
export default mergeConfig(baseConfig, {
  integrations: [blogEditor()],
  cacheDir: "./.astro/editor-cache",
  devToolbar: { enabled: false },
  vite: {
    cacheDir: "node_modules/.vite-editor",
    server: { strictPort: true, cors: false },
    optimizeDeps: {
      include: [
        "@codemirror/commands",
        "@codemirror/lang-markdown",
        "@codemirror/lang-yaml",
        "@codemirror/language",
        "@codemirror/search",
        "@codemirror/state",
        "@codemirror/view",
        "@lezer/highlight",
        "yaml",
      ],
    },
  },
});
