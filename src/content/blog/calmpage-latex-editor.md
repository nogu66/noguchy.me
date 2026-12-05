---
title: "LaTeX エディター「Calmpage」を自作した話"
pubDatetime: 2026-12-05T09:00:00+09:00
featured: false
published: true
tags: ["electron", "typescript", "latex", "claudecode", "adventcalendar"]
description: "macOS 向けの LaTeX エディター Calmpage を自作しました。作った理由と開発の流れ、Electron・CodeMirror 6・pdf.js・latexmk・SyncTeX・Agent Client Protocol など、中で使っている技術をまとめます。"
timezone: "Asia/Tokyo"
---

[Advent Calendar 2026](/advent-calendar/2026/)の5日目です。

今日は、自作した macOS 向けの LaTeX エディター「Calmpage」と、その中で使っている技術を紹介します。

**対象読者**

- Electron でデスクトップアプリを作ってみたい方
- 自作エディターに AI エージェントを組み込みたい方
- LaTeX で論文やレポートを書いている方

ソースコードは MIT ライセンスで公開しているので、先にコードを見たい方はリポジトリをご覧ください。

https://github.com/nogu66/calmpage

## Calmpage

**Calmpage**とは、LaTexで書かれたファイルに対して、左右でエディタとプレビューを開くためのエディタです。具体的には、左側のパネルで LaTeX を書き、右側のパネルでコンパイルした PDF を見ることができます。

![左に LaTeX のソース、右にコンパイルした PDF を並べた Calmpage の画面](/images/calmpage-latex-editor/calmpage-light.png)

ザックリとした流れとしては、入力が止まって1.2秒くらい経過すると、保存とコンパイルがされて、プレビューに反映がされます。

![左で題名を書き足すと、少しして右の PDF の題名も変わる](/images/calmpage-latex-editor/calmpage-typing.gif)

主な機能は次のとおりです。

- 手元の `latexmk` でコンパイル（`.latexmkrc` にも従う）。
- SyncTeX でソースと PDF を行き来（⌘J でソース → PDF、PDF を ⌘ クリックで PDF → ソース）
- エラーをエディターの該当行と「問題」の一覧に表示
- 命令・環境・`\ref`・`\cite` の補完、アウトライン、折りたたみ、英単語のスペルチェック
- フォルダ内の検索と置換、タブ、保存ごとのローカル履歴、複数ウインドウ
- AIエージェントパネルで Claude Code や Codex などのエージェントに、開いている書類をコンテキストとして渡して頼める

一応、Homebrew でも入れることは可能です。

```bash
brew install --cask nogu66/tap/calmpage
```

## なぜ作ったか

LaTexを使い始めたのきっかけは書類の作成に使うためです。いわゆる提出しなければいけない資料の作成にあたり、WordやPDFを使いたくないという思いがあり、論文の作成でも使用経験のあるLaTexを選択しました。

LaTeX を書くときは、Overleaf というクラウド上のエディタを使えば、同じようなことが実現できます。ただし、原稿をサーバーに上げてコンパイルする必要があります。

Gitでファイルを管理しつつ、ローカルでも迅速な編集と確認作業をしたいと思い開発したのが **Calmpage** です。名前のとおり、落ち着いて書ける「一枚の紙」を目指しています。

AIエージェントを組み込みことができるのですが、使いたい人だけが使えばよいという考えのもと、AI パネルは設定で丸ごと消せるようにしています。

## 開発の流れ

開発期間はとしては1週間集中して、Claude Code で実装を完結させました。

1. エディター（補完・アウトライン・折りたたみ・スペルチェック）
2. コンパイル（本体の書類の判定・処理系の選択・中止・中間ファイルの削除）
3. PDF（リンク・文字の選択・検索・ページ移動）
4. ファイル操作（新規作成・名前の変更・ゴミ箱）
5. 検索・タブ・履歴
6. AI機能

同時並列に複数の独立した機能を実装することで、衝突はほとんど起きませんでした。

## 技術スタック

| 領域            | 技術                                                      |
| --------------- | --------------------------------------------------------- |
| アプリ          | Electron 44 / electron-vite / Vite 8                      |
| 言語            | TypeScript 7                                              |
| エディター      | CodeMirror 6（LaTeX の字句解析は自作の StreamParser）     |
| PDF 表示        | pdf.js（pdfjs-dist）                                      |
| コンパイル      | latexmk / SyncTeX（ユーザーの TeX をそのまま使う）        |
| AI エージェント | Agent Client Protocol（@agentclientprotocol/sdk）         |
| 端末            | xterm.js / node-pty                                       |
| 会話の表示      | marked / DOMPurify / diff                                 |
| 設定の検証      | zod                                                       |
| テスト          | Playwright（playwright-core の Electron 起動）            |
| 配布            | electron-builder / Homebrew Cask / インストールスクリプト |
| CI              | GitHub Actions（macOS で typecheck と build）             |

依存はほぼ `devDependencies` で、実行時の `dependencies` はネイティブモジュールの `node-pty` だけです。それ以外は electron-vite がバンドルしています。

## 全体の構成

Electron の3層（main・preload・renderer）に分けています。

```mermaid
flowchart LR
  subgraph R["renderer（画面）"]
    ED["CodeMirror 6<br/>エディター"]
    PV["pdf.js<br/>プレビュー"]
    AI["AI パネル<br/>会話 / xterm.js"]
  end
  PL["preload<br/>contextBridge"]
  subgraph M["main（Node.js）"]
    WS["workspace<br/>ウインドウ1つ分の状態"]
    BD["build<br/>latexmk / synctex"]
    AC["acp<br/>エージェント"]
    TM["terminals<br/>node-pty"]
  end
  R <--> PL <--> M
  BD --> TEX["手元の TeX"]
  AC --> AG["Claude Code / Codex など"]
```

画面から Node.js の機能は直接触らず、preload の `contextBridge` で必要な関数だけを渡しています。ウインドウごとに `workspace` が1つあり、開いているフォルダ、ファイルの監視、コンパイル、エージェントを持ちます。複数ウインドウでも、それぞれが独立して動きます。

## コンパイルは latexmk に任せる

TeX の処理は自分で組まず、`latexmk` を子プロセスで起動しています。今あるプロジェクトの `.latexmkrc` がそのまま効くからです。

```ts:src/main/build.ts
const args = ['-interaction=nonstopmode', '-file-line-error', '-synctex=1', '-dir-report', ...engineOpts]
```

`-file-line-error` を付けると、エラーが `ファイル:行: メッセージ` の形でログに出力されます。これを読んで、エディターの該当行に印を付けています。BibTeX と Biber のエラーは `.blg` から読み、`.bib` の行に結び付きます。

## PDF プレビューは、ちらつかせない

PDF の表示には pdf.js を使い、ページごとに canvas に描いています。

コンパイルのたびに PDF を差し替えると、一瞬真っ白になります。そこで、新しい PDF を読み込んだら、見えているページを描き終えてから古いものと入れ替えています。差し替えの前にスクロール位置を割合で覚えておき、差し替え後に戻すので、読んでいた場所も動きません。

canvas の上には pdf.js のテキストレイヤーと注釈レイヤーを重ねています。これで文字の選択、PDF 内の検索、目次や `\ref`・URL のリンクをたどる操作ができます。

### SyncTeX

ソースと PDF の行き来は、TeX に付いてくる `synctex` コマンドを呼んでいます。

- ソース → PDF: `synctex view -i 行:列:ファイル -o PDF` で PDF 上の位置を得て、そこに印を出す
- PDF → ソース: `synctex edit -o ページ:x:y:PDF` でファイルと行を得て、エディターを移動する

## エディター：CodeMirror 6

エディターは CodeMirror 6 です。LaTeX の色分けには既存の `stex` モード（`@codemirror/legacy-modes`）がありますが、数式と命令の引数の区別がつきません。そのため、`StreamLanguage` 用の字句解析を自作しています。

字句解析で「命令」「数式」「ラベル」「パス」などの印を付けておくと、ほかの機能が使い回せます。

- 補完: `\ref{` の中ならプロジェクト全体のラベル、`\cite{` の中なら文献、`\includegraphics{` の中ならファイルのパスを出す
- スペルチェック: 印のない所（本文）の英単語だけを調べる

スペルチェックは macOS のスペルチェッカーを使っています。Electron の `webFrame.isWordMisspelled()` と `webFrame.getWordSuggestions()` を preload から渡しているだけで、辞書は持っていません。

## AI パネル：Agent Client Protocol

AI パネルは [Agent Client Protocol（ACP）](https://agentclientprotocol.com) で作りました。ACP は Zed が始めた**エディターと AI エージェントをつなぐプロトコル**です。エージェントを子プロセスで起動し、標準入出力の JSON-RPC で話します。

Calmpage はクライアント側で、主に次のことをします。

- エージェントから届く会話の流れ（`session/update`）を画面に出す
- ファイルを書き換える前の許可の確認に、差分と「許可・停止る」を出す
- エージェントからのファイルの読み書きに応え、変わったファイルを読み直してコンパイルし直す

ACP に乗っているので、エージェントごとの処理は書いていません。Claude Code と Codex は最初から入っていて、ほかのエージェントは [ACP の登録簿](https://agentclientprotocol.com/get-started/registry)から検索して追加できます。専用のバイナリで配られるエージェントは、ダウンロードして SHA-256 を確かめてから展開します。

エージェントの返答は marked で Markdown を HTML にし、DOMPurify で無害化してから表示しています。差分は `diff` パッケージの `diffLines` で作くられています。

### ターミナルにも対応

ACP に対応していないツールのために、ターミナルも使えるようになっています。xterm.js で画面を描き、node-pty でログインシェルを起動しています。ここで `claude` を起動すれば、Claude Code のコマンドがすべて使えます。ACPは非常に便利なAIエージェントとの連携プロトコルですが、スキルがコマンドとして選択できないなどの問題からターミナルも導入しています。

## テスト編：Playwright で Electron を動かす

エディタの自作にあたり、自動的にテストできる仕組みを導入しています。これによって、自分が確認する時には、すでに検証まで完了されている状態にできます。

自動テストは `scripts/smoke.mjs` にある2,000行のコードで行っています。playwright-core の `_electron` でビルド済みのアプリを起動し、実際の画面を操作しています。

```js:scripts/smoke.mjs
import { _electron as electron } from 'playwright-core'
```

コンパイル、エラーの表示、SyncTeX の両方向、外部からの変更、書類の切り替え、設定、AI パネルなどを順に確かめ、それぞれ `PASS` か `FAIL` を出します。AI パネルのテストには、最小限の ACP エージェント（`scripts/fake-acp-agent.mjs`）を自作することでテストしています。これによって、本物のエージェントやアカウントがなくてもテストを通すことができます。

README の画面写真と GIF も、Playwright と ffmpeg で撮るスクリプトにしました。画面を変えたら `npm run screenshots` で撮り直すことができます。

## 配布

electron-builder で `.app` を作り、GitHub Releases に置いています。入れ方は3つです。

- Homebrew Cask（自分の tap）
- `curl ... | bash` のインストールスクリプト
- `.dmg` を直接ダウンロード

Apple の公証を受けていないので、`.dmg` から入れると初回に macOS に止められてしまいます（注力プロジェクトなので講師賞は後回しになっています）。

ただし、Homebrew とスクリプトでインストールする分には、この手順は不要です。

## まとめ

Calmpage は、Electron の上に CodeMirror 6・pdf.js・latexmk・SyncTeX・ACP を組み合わせて作られています。。TeX の処理は latexmk に、PDF の描画は pdf.js に、AI エージェントとのやりとりは ACP に任せ、自分で書いたのはそれらの接続部分と書き心地に関わる細かい部分です。

LaTeX を書いている方は、ぜひ使ってみてください。不具合の報告やプルリクエストも歓迎です。

https://github.com/nogu66/calmpage
