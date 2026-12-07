# noguchy.me

個人の技術ブログサイトです。

## 技術スタック

- **Framework**: [Astro](https://astro.build/)
- **Theme**: [AstroPaper](https://github.com/satnaing/astro-paper)
- **Styling**: [TailwindCSS](https://tailwindcss.com/)
- **Deployment**: [Cloudflare Pages](https://pages.cloudflare.com/)

## ローカル開発

```bash
# 依存関係のインストール
pnpm install

# 開発サーバーの起動
pnpm run dev

# ビルド
pnpm run build
```

## 記事エディタ（ブログ）

`src/content/blog/` の記事を、本番と同じ見た目のプレビューを見ながら編集できます。

```bash
pnpm editor                          # 一覧から記事を選んで編集
pnpm editor noguchy-me-tech-stack    # 記事を直接開く
pnpm editor --port 4400 --no-open    # ポートの変更・ブラウザを開かない
```

- 左で Markdown を編集すると、右のプレビューに反映されます。`⌘S` / `Ctrl+S` で記事ファイルに保存します（自動保存はしません）。未保存の内容はブラウザに退避され、開き直すと復元されます。
- プレビューは `astro.config.ts` の設定と記事ページのレイアウト（`PostDetails.astro`）をそのまま使います。記法を追加しても、エディタ側の変更は不要です。
- 書式はショートカットか、エディタ上部のボタンで付け外しできます（もう一度押すと外れます）。文字を選んだまま `*` `` ` `` `~` を打つと、選択範囲を囲みます。

  | 書式                       | mac                   | Windows / Linux                      |
  | -------------------------- | --------------------- | ------------------------------------ |
  | 太字 / 斜体 / 取り消し線   | `⌘B` / `⌘I` / `⇧⌘X`   | `Ctrl+B` / `Ctrl+I` / `Ctrl+Shift+X` |
  | インラインコード / リンク  | `⌘E` / `⌘K`           | `Ctrl+E` / `Ctrl+K`                  |
  | 見出し2〜4 / 本文に戻す    | `⌥⌘2`〜`⌥⌘4` / `⌥⌘0`  | `Ctrl+Alt+2`〜`4` / `Ctrl+Alt+0`     |
  | 引用 / 箇条書き / 番号付き | `⇧⌘.` / `⇧⌘8` / `⇧⌘7` | `Ctrl+Shift+.` / `8` / `7`           |

- 画像はエディタに貼り付け（`⌘V`）またはドロップで挿入できます。CleanShot X などでクリップボードにコピーしたスクショをそのまま貼れます。名前を聞かれるので、Enter で日時の名前（例 `20261207-093012`）のまま確定するか、`rex-top` のように打ち直します。ダイアログで WebP・PNG・JPEG を選べます（既定は WebP、最後に選んだ形式を覚えます。動く画像の動きを保てるのは WebP だけで、JPEG の透過部分は白になります）。最大幅 2000px に縮めて `public/images/<記事名>/` に保存し、カーソル位置に `![](/images/<記事名>/….webp)` など を入れて代替テキストの位置にカーソルを置きます。同じ名前があれば `-2` などを付け、既存の画像は上書きしません。
- 「記事設定」で変えた項目だけが frontmatter に反映され、ほかの行は変わりません。スキーマ（`src/content.config.ts`）に合わない記事は保存されません。
- 保存時に、CI の `format:check` と同じ Prettier で整形します（画面上部でオフにできます）。
- 開いている記事が外部で更新されると、未保存の編集がなければ取り込み、あれば保存を止めてどちらを使うか確認します。
- リンクカードの情報は取得後に使い回します。取得し直すときは「再読込」を押します。
- プレビューで確認できないもの: `./image.png` のような相対パスの画像（`public/` の画像は表示されます）、OG 画像。MDX はブログの対象外（`.md` のみ）のため、扱いません。

ローカル専用です。`127.0.0.1` だけで待ち受け、書き込み先は `src/content/blog/` と `public/images/` に限定しています。設定は本番と別の `astro.editor.config.ts` にあり、本番ビルドには含まれません。実装は `tools/blog-editor/` と `scripts/blog-editor.mjs` です。

## ニュースサイト（news.noguchy.me）

同じリポジトリからニュース専用の Astro サイトを独立してビルドし、Cloudflare Workers Static Assets で公開します。個人サイトは `dist/`、ニュースサイトは `dist-news/` に出力します。

```bash
pnpm run dev:news     # http://localhost:4322/
pnpm run build:news   # ニュース専用ビルド
pnpm run preview:news # Workers のローカル環境で確認
pnpm run deploy:news  # ビルドして Workers に公開
```

ニュースの記事は引き続き `src/content/news/` に追加します。`pnpm new-news` で雛形を作成できます。画像は `public/images/news/`、サイト設定は `src/news.config.ts`、専用ページは `news-site/pages/` にあります。共通の Markdown 記法・X 埋め込み・テーマを引き継ぎます。

| 用途             | URL                                        |
| ---------------- | ------------------------------------------ |
| ニュース一覧     | `https://news.noguchy.me/`                 |
| 記事             | `https://news.noguchy.me/articles/記事名/` |
| 2ページ目以降    | `https://news.noguchy.me/page/2/`          |
| ニュース専用 RSS | `https://news.noguchy.me/rss.xml`          |

一覧 OGP は専用画像、記事 OGP は `ogImage` → `thumbnail` → 一覧用画像の優先順です。canonical・OGP URL・共有リンクは開発環境でも本番ドメインを使います。個人サイトの旧 `/news` ページは新サイトに転送されます。

### ローカル記事エディタ（News Studio）

#### Macアプリとして使う

```bash
pnpm run editor:news:install
```

`~/Applications/News Studio.app` が作成されます。Finderからダブルクリック、またはDockにドラッグして起動できます。専用ウィンドウで開き、ローカルサーバーも自動起動します。初回のアプリ作成にはXcode Command Line Toolsが必要です。

アプリはこのリポジトリとインストール時のNode.jsを利用します。移動・変更した場合はインストールコマンドを再実行してください。更新前のアプリは `.local/news-editor/app-backups/` に退避します。入力内容の自動退避はアプリ専用で、ブラウザ側とは別です。記事ファイルは共通です。アプリを閉じてもローカルサーバーは継続し、次回起動時に再利用されます。

#### ブラウザで使う

Notion風のリッチテキスト編集画面を、このリポジトリ専用に用意しています。

```bash
pnpm install
pnpm run editor:news
# http://127.0.0.1:4323/ を開く
```

- 左側の記事一覧から既存記事を開くか、「新しい記事」で下書きを作成します。
- 本文に直接入力できます。`/` から見出し・リスト・引用・コード・画像・区切り線・表を追加できます。文字を選択すると書式メニューが開きます。
- 画像は選択・貼り付け・ドロップで挿入できます。カバー画像も指定できます。画像は最大10MB、最大2400px幅のWebPに変換して `public/images/news/editor/` に保存します。アニメーション画像は静止画になります。
- タイトル・概要・日本時間の公開日時・タグ・公開設定を設定します。「記事設定」から要点、ファイル名、Markdownのダウンロードも操作できます。
- StudioとGitの作業ツリー（`src/content/news/`）は自動同期します。外部で追加・更新・削除した記事は約1秒で一覧に反映され、開いている記事も未保存の入力がなければ自動で更新されます。ウィンドウに戻ったときも再確認します。
- Studioの入力は、操作が止まって約0.8秒後に記事ファイルへ自動保存します。タイトルと有効な日時が必要で、公開対象の記事には概要と本文も必要です。未入力・保存失敗・競合時の入力はブラウザ内に退避します。**「保存する」または `⌘S` / `Ctrl+S`** で即時保存もできます。自動退避は同じブラウザ・同じURL内でのみ復元でき、ブラウザのデータを消すと失われます。
- **「保存して公開」** は保存後に `pnpm run deploy:news` を実行し、`news.noguchy.me` へ反映します。初回だけ `pnpm exec wrangler login` が必要です。同期対象はローカルの作業ツリーで、Gitのcommit・push・pullは自動実行しません。`git pull` 等で取り込んだ変更もStudioに反映されます。
- 下書きはサイトに表示されません。「公開対象」で保存した記事は、**「保存して公開」** で公開できます。エディタは最後に成功したデプロイ時点のリビジョンを記録し、記事ごとに「公開済み」「未公開の変更」「公開待ち」を表示します。**保存だけではデプロイ・コミットは行いません。**
- 既存記事の更新前には `.local/news-editor/backups/` に元ファイルを保存します。外部で変更された記事は上書きを拒否します。入力をダウンロードしてから「記事ファイルから読み直す」で最新内容を確認できます。
- ヘッダーの**「Codexに相談」**から、ChatGPT風のチャット形式で開いている記事について相談できます。サイドバー上部のクイックアクセスには「下書きを作成」「タイトル案」「概要を書く」「構成を提案」を用意しています。自由な依頼も入力でき、回答はコピーまたはタイトル・概要・本文へ反映できます。ローカルの `codex app-server` に標準入出力で接続し、記事ファイルへ直接書き込まない読み取り専用モードで動作します。利用にはCodex CLIのインストールとログインが必要です。Macアプリを使う場合は、CLIを用意してから `pnpm run editor:news:install` を再実行してください。
- Zenn独自記法・HTML・数式などを含む本文は、内容を保持するためMarkdown編集で開きます。プレビューは標準Markdownの簡易表示で、X等の埋め込み・独自記法はサイト側で描画します。Tiptapの[Markdown機能](https://tiptap.dev/docs/editor/markdown/getting-started/installation)を利用しています。

ローカルの `127.0.0.1` のみに接続を受け付けます。ログイン・外部CMS・データベースは不要です。ポート変更は `NEWS_EDITOR_PORT=4324 pnpm run editor:news`。公開サイトのビルドにエディタは含まれません。

保存時はリポジトリのPrettier設定に合わせて整形します。コードブロック等の構文が原因で整形できない場合は、元ファイルを変更せずエラーを表示します。

実装は `tools/news-editor/` と `scripts/news-editor-*.mjs`。サーバーの変更時は再起動してください。エディタの保存・バックアップ・競合検出などのテストは `pnpm test scripts/news-editor-store.test.mjs` で実行できます。

画像は追加時にファイル保存されます。本文から画像を外しても元画像は残ります。不要画像やバックアップの自動削除は行いません。

### Workers への初回公開手順

1. `pnpm exec wrangler login` で `noguchy.me` ゾーンを管理する Cloudflare アカウントにログインします。
2. `pnpm run deploy:news` を実行します。`wrangler.news.jsonc` の Custom Domain 設定により `news.noguchy.me` を Worker に接続します。
3. 新サイトの記事と OGP が本番で表示されることを確認してから、転送を含む個人サイトを公開します。

Workers の Git 連携を使う場合は、このリポジトリのルートを指定し、ビルドコマンドを `pnpm run build:news`、デプロイコマンドを `pnpm exec wrangler deploy --config wrangler.news.jsonc` に設定します。既存の個人サイトとは別の Worker `noguchy-news` を使用します。

Cloudflare アカウントや DNS の接続はローカルのビルドだけでは行われません。設定の詳細は [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/) と [Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) を参照してください。

## ライセンス

MIT License
