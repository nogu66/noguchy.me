---
title: "個人サイトを支える技術 2026"
pubDatetime: 2026-12-01T09:00:00+09:00
featured: false
published: true
tags:
  [
    "astro",
    "tailwindcss",
    "vercel",
    "cloudflare",
    "claudecode",
    "adventcalendar",
  ]
description: "個人サイト noguchy.me の技術構成を、Astro によるサイト本体、Zenn 互換の Markdown、OG 画像の自動生成、インフラ、AI エージェントとの開発まで、実際のコードと一緒にまとめました。"
timezone: "Asia/Tokyo"
---

[Advent Calendar 2026](/advent-calendar/2026/)の1日目です。今日から25日まで、毎日1本記事を投稿します。

初日は、このサイト「noguchy.me」を支える技術を紹介します。

**対象読者**

- 個人サイトやブログを自作したい方
- Astroで、Zennのような書き心地のブログを作りたい方

サイト本体のソースコードは公開しているので、興味がある人はご覧ください。

https://github.com/nogu66/noguchy.me

## 全体像

まず、使っている技術の一覧です。

| 領域           | 技術                                                          |
| -------------- | ------------------------------------------------------------- |
| フレームワーク | Astro 5 / TypeScript                                          |
| ベーステーマ   | AstroPaper                                                    |
| スタイル       | Tailwind CSS 4                                                |
| UI             | Astroコンポーネント / React 19 / MDX                          |
| Markdown       | remark・rehypeの自作プラグイン / Shiki / KaTeX / mermaid      |
| 検索           | Pagefind                                                      |
| OG画像         | Satori / resvg                                                |
| 画像処理       | sharp                                                         |
| ニュース編集   | Vite / React / TipTap / Swift（WKWebView） / Codex App Server |
| ホスティング   | Vercel（本体） / Cloudflare Workers（ニュース）               |
| DNS            | Cloudflare                                                    |
| CI             | GitHub Actions                                                |
| 品質           | ESLint / Prettier / astro check / Vitest                      |
| 計測           | Google Analytics 4 / Google Search Console                    |
| 開発           | Claude Code / Codex                                           |

記事を書いてから公開されるまでの流れは、次のとおりです。

```mermaid
flowchart TD
  MD["Markdown<br/>src/content/"] --> AB["astro build"]
  PL["自作 remark / rehype<br/>プラグイン"] --> AB
  OG["Satori + resvg<br/>OG画像"] --> AB
  AB --> PF["Pagefind<br/>検索インデックス"]
  PF --> VC["Vercel<br/>noguchy.me"]
  VC -. "rewrite: /sandbox" .-> SB["別のVercelプロジェクト"]
```

現状、データベースを別で用意しているわけではなく、すべての情報をリポジトリ内でMarkdownとして保持しています。それを、ビルド時にすべて静的なHTMLとしています。

## サイト本体

サイト本体は[Astro](https://astro.build/)製です。[AstroPaper](https://github.com/satnaing/astro-paper)というブログテーマをベースにしていますが、ほぼ全ページにカスタマイズを行っています。

### コンテンツはスキーマで検証する

大きく分けるとブログ、登壇、受賞の３種類のコンテンツを投稿できるようにしています。それを、AstroのContent Collectionsで管理しています。frontmatterの型はZodで定義しています。

```ts:src/content.config.ts
const talks = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: `./${TALKS_PATH}` }),
  schema: () =>
    z.object({
      title: z.string(), // 登壇タイトル
      event: z.string().optional(), // イベント名
      date: z.date(), // 登壇日
      slideUrl: z.string().url().optional(), // スライドURL
      // ...
    }),
});
```

日付を書き忘れたり、URLの形式を間違えたりすると、ビルドが失敗します。ファイル名が`_`で始まるMarkdownは読み込まれないので、記入例や記法の確認用ファイルを同じフォルダに置いています。特に、ブログのサンプル記事を置いておくと、記法を忘れた時に便利です。

## Zennと同じ記法で書けるMarkdown

以前からZennを技術記事の投稿先として利用していました。なので、個人サイトであっても、同様の体験で記事の執筆から公開までを行えることがマストでした。

そこで本サイトでは、**Zennの公式パッケージを使わず、remarkとrehypeのプラグインを自作して、Zennと同じ記法で書けるようにしました。** そのため、同じMarkdownをZennにもこのサイトにも置くことができます。

| プラグイン              | 役割                                             |
| ----------------------- | ------------------------------------------------ |
| `remark-zenn-source`    | `:::message`、`:::details`、画像の幅指定         |
| `remark-zenn-code`      | コードブロックのファイル名、`diff 言語`          |
| `remark-zenn-mermaid`   | mermaidの図                                      |
| `remark-zenn-figure`    | 画像のキャプション                               |
| `remark-zenn-embed`     | リンクカード、YouTube・X・GitHub・Gistの埋め込み |
| `remark-has-math`       | 数式を含む記事かどうかの判定                     |
| `rehype-content-images` | 画像の遅延読み込みとサイズ付与                   |

### 標準のパーサーで壊れる記法は、先に書き換える

`:::message`や画像の幅指定は、標準のMarkdownパーサーを通すと崩れてしまいます。構文木になってからでは直しにくいので、`remark-zenn-source`は元のソース文字列をHTMLに書き換え、もう一度パースし直して構文木ごと置き換えます。

```js:src/plugins/remark-zenn-source.mjs
const transformed = transformSource(body);
if (transformed === body) return;

const newTree = parse(transformed);
tree.children = newTree.children;
```

構文木を丸ごと置き換えるので、**このプラグインは必ず先頭に登録する必要があります。** 後ろに置くと、それより前のプラグインの変更がすべて消えます。

もう1つ注意がいるのは、コードブロックの中です。Zenn記法を解説する記事では、コードブロックの中に`:::message`がそのまま出てきます。これを変換しないように、コードフェンスの開始と終了を1行ずつ追いかけています。

### リンクカードはビルド時に作る

URLだけの行を書くと、ビルド時に相手のページのOGPを取得して、リンクカードのHTMLにします。取得に失敗したら通常のリンクとして表示するので、相手のサイトが落ちていてもビルドは止まりません。

:::message
カードにするのは、単独の行に書かれたURLだけです。文中や箇条書きの中のURLは、リンクのまま残します。
:::

### 数式がある記事だけKaTeXのCSSを読む

数式はremark-mathとrehype-katexで描画します。KaTeXのCSSは、以前は全ページで読み込んでいました。今は数式を含む記事だけです。

最初に考えた「本文に`$`があるか」という判定では、シェルの変数や金額まで数式と誤認してしまいます。そこで、remark-mathが実際に数式ノードを作ったかどうかを見て、frontmatterに`hasMath`を立てる方式にしました。

## 検索はPagefind

検索は[Pagefind](https://pagefind.app/)です。ビルド後のHTMLからインデックスを作るため、検索用のサーバーも外部サービスもいりません。

```bash
astro check && astro build && pagefind --site dist && cp -r dist/pagefind public/
```

最後の`cp`は、手元の開発サーバーでも検索を試せるようにするためのものです。

検索画面は`⌘K`または`Ctrl+K`で開きます。PagefindのJavaScriptを読み込むのは、モーダルを開いた後です。検索しない人には読み込ませません。

なお、Pagefindは日本語のステミング（語形変化の吸収）には対応していません。活用形をまたいだ検索はできないので、利用数が多くないことから割り切っています。

## OG画像はビルド時に自動生成

記事のOGP画像は、ビルド時に記事のタイトルから動的に作成しています。[Satori](https://github.com/vercel/satori)がレイアウトをSVGにし、[resvg](https://github.com/thx/resvg-js)がPNGに変換しています。

日本語で困るのがフォントです。Noto Sans JPを丸ごと読み込むと重いので、Google Fontsの`text`パラメーターに実際に使う文字を渡し、必要な文字だけのフォントを取得しています。

```ts:src/utils/loadGoogleFont.ts
const API = `https://fonts.googleapis.com/css2?family=${font}:wght@${weight}&text=${encodeURIComponent(text)}`;
```

:::details 古いSafariのUser-Agentを送っている理由
Google Fontsは、ブラウザに合わせて返すフォントの形式を変えます。新しいブラウザにはWOFF2を返しますが、SatoriはWOFF2を読めません。そこで、古いSafariのUser-Agentを送ってTrueTypeを受け取っています。
:::

アドベントカレンダーのOGP画像も同じ仕組みです。記事を1本足してビルドすると、カレンダーの絵も更新されます。

## デザインはCSS変数とTailwind CSS 4

サイトのデザインは、この1年で大きく3回変わりました。

- **3月：** astroplate風のレイアウトに変更し、検索モーダルとMDXのショートコードを追加
- **10月：** 「Cobalt Wave」と名付けたデザインに変更。白と黒にコバルトブルー、角は直角
- **11月：** 紺の文字、角丸のカード、見出しにZen Maru Gothicを使う柔らかい見た目に変更

色は`--ink`や`--cobalt`といった意味ベースのCSS変数で持ち、Tailwind CSS 4の`@theme inline`でユーティリティクラスにつないでいます。

```css:src/styles/global.css
html[data-theme="dark"] {
  --surface: #0b1224;
  --ink: #eef1f7;
  --cobalt: #8fb0f0;
}

@theme inline {
  --color-surface: var(--surface);
  --color-ink: var(--ink);
  --color-cobalt: var(--cobalt);
}
```

ダークモードは`data-theme`属性の切り替えです。CSS変数の値が変わるだけなので、各コンポーネントに`dark:`を書き足す場面はほとんどありません。テーマを決めるスクリプトは、表示前に同期実行されるようHTMLに直接埋め込んでいます。外部ファイルにすると、一瞬だけ別テーマの色が見えるためです。

## インフラ

### 本体はVercel

サイト本体はVercelに置いています。

ただし、この個人サイトを作成したタイミングだとVercelが便利だったのですが、今から作るならCloudflareで全て作り切るほうが楽だと思います。

このサイトで使っているDNSもCloudflare Domainに移行していますし、Cloudflare Workersも部分的に活用しています。

また、Vercelは商用利用ができないので、Cloudflareでも同等の機能を持っているので、そちらをオススメします。おそらく、自分自身もそろそろCloudflareにサイトを移します。

## 遊びのページ

全く実用的ではないページも、このサイト上には存在しています。

### コマンドで操作できる /terminal

[/terminal](/terminal/)は、サイト全体をコマンドで操作できるページです。`/posts`で記事一覧、`/read 1`で記事を開く、`/theme dark`でテーマ変更、といった操作ができます。`/help`でコマンドの一覧が出ます。

入力の解釈や検索は、画面に依存しない純粋な関数として切り出し、Vitestでテストしています。

[このサイト](https://claude.dev/terminal/)を見て、面白かったのでパクりました。

### Claude Mods チートシート

[Claude Modsのチートシート](/claude-mods-cheatsheet/)は、1枚のHTMLからPNG、SVG、WebPを日本語と英語で書き出しています。SVGは、ヘッドレスChromeでPDFにしたものを`pdftocairo`で変換します。文字がアウトラインになるので、どの環境でも同じ見た目です。

このページは、変化の早いなかでチートシートをなるべく最新化したいという思いのもと、個人サイトに入れています。

## 表示速度のためにやったこと

派手な最適化はしていませんが、無駄な読み込みを1つずつ減らしています。

- **PNGの再圧縮：** 9月に可逆圧縮をかけ直し、合計5.35MBを3.01MBに削減
- **アイコンの縮小：** 7月に見直した時点で、faviconが207KBもあった。表示サイズに合わせて縮小
- **CSSの外部ファイル化：** 全ページに埋め込んでいた共通CSSを外部ファイルにし、ページをまたいでキャッシュが効くように変更
- **Google Analyticsの後回し：** `gtag.js`をページの`load`イベントの後に読み込む
- **画像サイズの自動付与：** ビルド時にsharpで画像の実寸を読み、`width`と`height`を付けてレイアウトのずれを防ぐ

CSSについては、以前は逆にHTMLへ埋め込む設定でした。ただ、`ClientRouter`は遷移のたびに次のページのHTMLを取得します。埋め込みだと、約13KB（gzip後）の同じCSSを毎回ダウンロードすることになっていました。

画像サイズの付与では、記事の先頭の画像だけ`loading="lazy"`を付けません。最初に見える大きな画像を遅らせると、LCP（最大の要素が表示されるまでの時間）が悪化するためです。

## AIエージェントとの開発

このサイトは、かなりの部分をClaude Codeと作っています。マージを除く139コミットのうち、**98コミット（約7割）をClaudeに開発させています。** 確認すると、Sonnet 4.5からOpus 5.5、Fable 5.2まで、その時々のモデルで作っているのだなと感慨深いです。

エージェントに任せるための仕組みは、非常にシンプルかつ簡素です。

- **`CLAUDE.md`と`AGENTS.md`：** Claude CodeとCodexの両方に、同じ作業手順と記法を伝える
- **作業後のチェック：** lint、フォーマット、ビルドを必ず通すと明記する
- **テスト：** 自作プラグインを中心に、12ファイル、79件のテストがある
- **CI：** 上のチェック

Markdownの変換は、1か所直すと別の記法が壊れることがあります。変換前と変換後を書いたテストがあると、エージェントが自分で間違いに気付いて直すことができます。すべての記法を並べた確認用の記事も、非公開でリポジトリに入れています。

## まだ残っている課題

- **Astro 6への移行：** 今はAstro 5とVite 6の組み合わせで、Tailwind CSSのプラグイン登録に`@ts-ignore`が残っている
- **ビルド時の外部依存：** リンクカードとOG画像のフォントを、ビルドのたびに外部から取得している

## まとめ

noguchy.meの構成を一言でまとめると、「Markdownをリポジトリに置き、ビルド時に全部作る」です。検索もOG画像もリンクカードも、公開した時点で出来上がっています。運用するサーバーもデータベースもありません。
