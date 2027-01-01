import eslintPluginAstro from "eslint-plugin-astro";
import globals from "globals";
import tseslint from "typescript-eslint";

export default [
  ...tseslint.configs.recommended,
  ...eslintPluginAstro.configs.recommended,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },
  { rules: { "no-console": "error" } },
  {
    ignores: [
      "dist/**",
      "dist-news/**",
      ".wrangler/**",
      ".local/news-editor/**",
      ".astro",
      "public/pagefind/**",
      "public/games/daken-yakou/**",
      "public/games/kingyo-hitosukui/**",
      "public/games/miyakodori/**",
      "public/games/pickleball/**",
      "public/games/roxrush/**",
      ".claude/worktrees/**",
    ],
  },
];
