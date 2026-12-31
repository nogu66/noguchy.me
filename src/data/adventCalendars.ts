import type { AdventCalendar } from "@/utils/adventCalendar";

// Advent Calendar の記事一覧（年ごと）
// 記事を公開したら、その日の entry に url を足す。url がない entry は「予定」として表示する。
// platform は url から自動判定する（noguchy.me / zenn.dev / x.com）。
//
// 例:
//   { day: 1, title: "Claude Code の始め方", url: "/posts/claude-code-start/" },
//   { day: 2, title: "Codex と並べて使う", url: "https://zenn.dev/nogu66/articles/xxxx" },
//   { day: 3, title: "1日1本書いてみて", url: "https://x.com/_nogu66/status/xxxx" },
//   { day: 4, title: "MCP サーバーを自作する" }, // 予定
export const ADVENT_CALENDARS: AdventCalendar[] = [
  {
    year: 2026,
    title: "nogu Advent Calendar 2026",
    description:
      "12月1日から25日まで、毎日1本記事を書きます。このサイト・Zenn・X のどこかに公開した記事を、日付ごとにまとめています。",
    entries: [
      {
        day: 1,
        title: "個人サイトを支える技術 2026",
        url: "/posts/noguchy-me-tech-stack/",
      },
      {
        day: 2,
        title: "技術記事・技術登壇の重要性",
        url: "/posts/importance-of-output/",
      },
      {
        day: 3,
        title: "データビジネスにおけるAIの学習問題",
        url: "/posts/data-business-and-ai/",
      },
      {
        day: 4,
        title: "HACK.BAR 心斎橋に行ってきた",
        url: "/posts/hackbar-shinsaibashi/",
      },
      {
        day: 5,
        title: "LaTeX エディター「Calmpage」を自作した話",
        url: "/posts/calmpage-latex-editor/",
      },
      {
        day: 6,
        title: "モダンなターミナル「Rex」を使ってみた",
        url: "/posts/rex-terminal-with-claude-code/",
      },
      {
        day: 7,
        title: "個人サイトを支える技術 ~ エディタ編 ~",
        url: "/posts/noguchy-me-tech-stack-editor/",
      },
      {
        day: 8,
        title: "Raycast ビギナーを沼らせたい",
        url: "/posts/raycast-numaraseru/",
      },
      {
        day: 9,
        title: "開発環境 ~ 2026 冬 ~",
        url: "/posts/dev-env-2026-winter/",
      },
      {
        day: 10,
        title: "個人的パーソナルエージェントの活用方法",
        url: "/posts/personal-agent-use-cases/",
      },
      {
        day: 11,
        title: "Cygames の AWS 移行を機に国内クラウドの現状を調べてみた",
        url: "/posts/domestic-cloud-research/",
      },
      {
        day: 12,
        title: "AI エージェント同士が会話できるツール「nenwa」を自作した話",
        url: "/posts/nenwa-agent-messaging/",
      },
      {
        day: 13,
        title: "Rex を使い始めて１週間経ったけど、実際どう？",
        url: "/posts/rex-after-a-week/",
      },
      {
        day: 14,
        title: "Zenn の投稿上限と性善説の崩壊",
        url: "/posts/zenn-rate-limit-and-good-faith/",
      },
      {
        day: 15,
        title: "自作QRコード作成アプリのすゝめ",
        url: "/posts/qr-code-basics-and-generator/",
      },
      {
        day: 16,
        title: "書店のデータ管理から学ぶ リアルタイムとバッチの使い分け",
        url: "/posts/bookstore-realtime-and-batch/",
      },
      {
        day: 17,
        title: "AIネイティブなブラウザ「ego lite」を使ってみた",
        url: "/posts/ego-lite-browser/",
      },
      {
        day: 18,
        title: "デジタル庁の「AI 駆動開発実践ガイドブック」を読んでみた",
        url: "/posts/digital-agency-ai-driven-dev-guidebook/",
      },
      {
        day: 19,
        title:
          "「ESP32 iPhone Agent」で iPhone を AI に操作させてみよう ~入門編~",
        url: "/posts/esp32-iphone-agent/",
      },
      {
        day: 20,
        title:
          "「ESP32 iPhone Agent」で iPhone を AI に操作させてみよう ~試行錯誤編①~",
        url: "/posts/esp32-iphone-agent-trial-and-error/",
      },
      {
        day: 21,
        title: "基板を発注できるJLCPCBってなんですか？",
        url: "/posts/jlcpcb-research/",
      },
      {
        day: 22,
        title: "Claude Opus 5.6 が出たよ",
        url: "/posts/claude-opus-5-6/",
      },
      {
        day: 23,
        title: "Opus 5.6 にゲームを作ってもらおう",
        url: "/posts/opus-5-6-kingyo-game-dev/",
      },
      {
        day: 24,
        title: "Grok Bot の新しいチケット予約機能はどう変わったか",
        url: "/posts/grok-bot-movie-ticket/",
      },
      {
        day: 25,
        title: "2026年のAI関連の出来事を振り返る",
        url: "/posts/ai-news-2026/",
      },
    ],
  },
];
