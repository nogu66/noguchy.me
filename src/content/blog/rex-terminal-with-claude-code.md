---
title: "モダンなターミナル「Rex」を使ってみた"
pubDatetime: 2026-12-06T09:00:00+09:00
featured: false
published: true
tags: ["rex", "terminal", "claudecode", "adventcalendar"]
description: "ターミナルアプリ Rex を使ってみました。rex コマンドでタブやペインを操作する仕組みと、開発サーバーを別タブで起動してもらったときの流れ、使ってみた所感をまとめます。"
timezone: "Asia/Tokyo"
---

[Advent Calendar 2026](/advent-calendar/2026/)の6日目です。

今日は、新たなターミナルアプリ「[Rex](https://www.superlogical.com/rex)」を 使ってみました。

**対象読者**

- Claude Code や Codex をターミナルで使っている方
- エージェントに開発サーバーやテストを別のタブで動かしてほしい方
- tmux の代わりになるものを探している方

## Rex とは

Rex は、タブやペインをコマンドから操作できるターミナルアプリです。いわゆる、**ターミナルマルチプレクサ**というものです。

![Rex のトップページ。「Meet Rex. The magical, modern terminal.」の文字と、Mac のターミナル画面、iPhone の画面が並ぶ](/images/rex-terminal-with-claude-code/rex-top.webp)

Mitchell Hashimoto の新会社 Superlogical によって作られています。Mitchellは、Ghostyの作者としても知られています。

https://www.superlogical.com/rex

### 対応している OS

![Rex のダウンロードページ。アプリ・モバイル・サーバーのみの3段に分けて、対応する OS が並ぶ](/images/rex-terminal-with-claude-code/rex-download.webp)

Rex は2026年12月時点では無料で使えます。また、対応状況は次のとおりです。

| 種類                           | OS               | 条件                                 |
| ------------------------------ | ---------------- | ------------------------------------ |
| アプリ（Rex Server を含む）    | macOS            | macOS 15 以降                        |
|                                | Windows（Alpha） | Windows 10 1809 以降（早期アクセス） |
|                                | Linux            | 開発中                               |
| モバイル                       | iPhone / iPad    | iOS 26 以降（App Store）             |
|                                | Android          | 開発中                               |
| サーバーのみ（x86-64 / ARM64） | Linux            | glibc 2.26 以降、または Alpine 3.21  |
|                                | FreeBSD          | FreeBSD 14.0 以降                    |
|                                | Windows          | Windows 10 1809 以降                 |

Windows は Alpha の早期アクセスなので、デスクトップアプリとしてすぐに使えるのは今のところ macOS だけです。サーバーのみの版は、アプリを入れないマシン（Linux のサーバーなど）に Rex Server だけを入れるためのものです。

Rexの特徴として、アプリが用意している `rex` コマンドによって、次のようなことができます。

- タブを開く
- ペインを分割する
- ペインを移動・入れ替え・最大化する
- 別のペインに文字を打ち込む、キーを送る
- 別のペインの画面と履歴（スクロールバック）を読み取る
- 登録した別のマシンでコマンドを動かす、ポートを転送する、ファイルをコピーする

その他の詳細な仕様については、ドキュメントをご覧ください。

https://www.superlogical.com/rex/docs

Rex の用語は少し独特で、CLI ではタブを **window**、ペインを **block** と呼びます。今回はバージョンは 1.0.1 を使っています。

## Claude Code から使う

Rex の中で Claude Code を起動すると、セッションの最初に次のような情報が渡されます。

```text
REX_SERVER=unix:///Users/xxx/Library/Application%20Support/rex/server.sock
REX_BLOCK=block:01a24704-...
```

`REX_BLOCK` は、Claude Code が動いているペインの ID です。これがあるので、Claude Code は「自分のいるペインの下を分割する」「自分と同じセッションにタブを開く」といった操作ができます。

使い方は `rex` コマンドが持っているガイドにまとまっていて、Claude Code はそれを読んでからコマンドを組み立てます。

## 開発サーバーを別のタブで起動してもらう

試しに、このサイト（Astro）のリポジトリで「新しいタブで pnpm dev を起動して」と頼んでみました。起動が終わると「http://localhost:4321/ で開けます」と返ってきます。

そして、次の画像のようにサーバー専用のタブが追加されて、サーバーの起動がされていることがわかります。

![Claude Code のタブ。「別のタブでサーバーを開いて欲しいです」と頼むと、Rex に pnpm dev のタブを開いて開発サーバーを起動したと返ってくる](/images/rex-terminal-with-claude-code/rex-claude-code-tab.webp)

![追加された pnpm dev のタブ。astro dev が起動し、http://localhost:4321/ で待ち受けている](/images/rex-terminal-with-claude-code/rex-pnpm-dev-tab.webp)

ここでよかったのは次の3点です。

- **作業中のタブがそのまま使える**。`--focus=false` で開くので、画面が勝手に切り替わりません
- **サーバーはシェルから起動している**。止めたいときは、そのタブで Control-C を押せばプロンプトに戻ります。もう一度起動するのも同じタブでできます
- **起動したかどうかまで確認してくれる**。エージェントが別のタブの出力を読めるので、「起動しました」か「エラーが出ました」までを1回の依頼で返してくれます

:::message
Claude Code の Bash ツールでもサーバーをバックグラウンドで起動できますが、その場合の出力はエージェント側にしか見えません。Rex のタブで動かすと、自分でもそのタブを開いてログを見られます。
:::

## モバイルアプリから見る

<!-- TODO:モバイルアプリの説明を書く -->

![iPhone の Rex アプリ。Mac のセッションに、pnpm dev サーバー起動と pnpm dev の2つのタブが並ぶ](/images/rex-terminal-with-claude-code/rex-mobile-sessions.webp)

![iPhone の Rex アプリで pnpm dev のタブを開いたところ。Mac で動いている開発サーバーのログが見える](/images/rex-terminal-with-claude-code/rex-mobile-pnpm-dev.webp)

## ほかにできること

今回は試していませんが、ガイドには次のような使い方も載っています。

- 自分のペインの下にログ用のペインを開き、テストやリンターを流す
- エディターと `top` を左右に並べる、といった配置をまとめて作る
- 別のマシンでコマンドを動かす（`rex -S ホスト名`）、ポートを転送する（`rex forward`）、ファイルをコピーする（`rex cp`）
- Rex のアプリ側で URL やファイルを開く（アプリ側で Remote Control を有効にした場合）
- Lua で設定やキー操作を書く（`init.lua`、`rex do`）

## 使ってみた所感

一番の違いは、エージェントが「自分の外のターミナル」を扱えることでした。これまでは、開発サーバーは自分で別のタブを開いて起動し、エラーが出たらログをコピーして Claude Code に貼っていました。Rex だと、起動もログの読み取りもエージェントに任せられます。

一方で、エージェントはほかのペインに文字を打ち込んだり、プロセスを止めたりもできます。どのタブやペインを触らせるかは、頼むときに具体的に伝えたほうがよさそうです。

## まとめ

- Rex は、タブやペインを `rex` コマンドで操作できるターミナルアプリ
- Claude Code は自分のペインの ID を受け取るので、「隣に開く」「下に分割する」といった頼み方ができる
- 開発サーバーを別のタブで起動して、起動したかどうかの確認まで任せられる

明日もお楽しみに。
