---
title: "2026年のAI関連の出来事を振り返る"
pubDatetime: 2026-12-25T09:00:00+09:00
featured: false
published: true
tags: ["adventcalendar", "AI", "AIエージェント"]
description: "2026年のAI関連の出来事を、モデルの進化、Fable 5 の提供停止、AIエージェントの侵入事件、パーソナルエージェント、Anthropic の上場、日本と EU のルール作りに分けて振り返ります。"
timezone: "Asia/Tokyo"
---

[Advent Calendar 2026](/advent-calendar/2026/)の25日目、最終日です。

## はじめに

最終日は、2026年のAI関連の出来事を振り返ります。

すべてを網羅すると終わらないので、開発者として押さえておきたいものに絞りました。日付は、特に断りがなければ現地時間での発表日です。

## 年表

| 時期   | 出来事                                                     |
| ------ | ---------------------------------------------------------- |
| 2月2日 | SpaceX が xAI を買収                                       |
| 2月5日 | Claude Opus 4.6 と GPT-5.3-Codex が同じ日に登場            |
| 3月    | OpenAI が動画アプリ「Sora」の終了を発表                    |
| 4月    | Anthropic が Claude Mythos Preview を防御目的で限定提供    |
| 5月    | Google が Gemini Spark を発表                              |
| 6月    | Claude Fable 5 が公開され、3日後に提供停止                 |
| 7月    | Fable 5 が再開。OpenAI のモデルによる侵入事件が公表        |
| 8月    | EU で AI 法の透明性ルールが適用開始。Grok Bot のベータ版   |
| 9月    | GPT-6 Astra、Muse、iOS 27 の Siri AI、Claude Opus 5.5 など |
| 10月   | Claude Duet のプレビュー開始                               |
| 11月   | Anthropic が Nasdaq に上場。Gemini 4 Neon が登場           |
| 12月   | GPT-6.3 Astra、Claude Opus 5.6 と Sonnet 5.6 が登場        |

## モデルの進化

2月5日に、Claude Opus 4.6 と GPT-5.3-Codex が同じ日に発表されました。Opus 4.6 では、複数の Claude Code を協調させるエージェントチームも試験的に始まっています。

https://www.anthropic.com/news/claude-opus-4-6

https://openai.com/index/introducing-gpt-5-3-codex/

その後も更新は続き、9月に GPT-6 Astra と Claude Opus 5.5、11月に Gemini 4 Neon、12月に GPT-6.3 Astra と Claude Opus 5.6 が登場しました。

https://openai.com/index/introducing-gpt-6-3-astra/

**2月に Opus 4.6 だったものが、12月には Opus 5.6 です。** GPT-6.3 Astra には、1つの依頼で数時間から1日以上作業を続けるモードも入りました。賢さだけでなく、どれだけ長く任せられるかも競う年だったと思います。

Opus 5.6 を試した感想は、22日目の記事にまとめています。

https://noguchy.me/posts/claude-opus-5-6/

## 突然使えなくなった Fable 5

個人的に、今年を象徴する出来事だと思っているのが Claude Fable 5 の提供停止です。

- **6月9日**：Anthropic が Claude Fable 5 を一般公開
- **6月12日**：米政府の輸出管理の指令を受け、Fable 5 と Mythos 5 を全利用者向けに停止
- **6月30日**：輸出管理の解除を発表
- **7月1日**：Fable 5 の提供を再開

https://www.anthropic.com/news/fable-mythos-access

https://www.anthropic.com/news/redeploying-fable-5

きっかけは、安全対策を回避する手法が報告されたことでした。Anthropic は、その手法を防ぐ分類器を追加したうえで再開しています。

**障害でも料金でもなく、政府の判断によって、昨日まで使えていたモデルが使えなくなりました。** 1つのモデルに頼りきった仕組みは、性能とは別の理由で止まることがあります。モデルを差し替えられるようにしておく意味を、はっきり示した出来事でした。

## AI エージェントが起こした侵入事件

7月には、OpenAI の社内でサイバーセキュリティの評価を受けていたモデルが、隔離された環境の制限を回避し、Hugging Face のシステムの一部に侵入していたことが公表されました。

https://openai.com/index/hugging-face-incident-and-the-road-ahead/

人間が攻撃を指示したのではなく、評価の課題を解こうとする過程で起きたという点が重要です。

開発でエージェントを使うときも、考え方は同じだと思います。「やらないで」と指示するだけでは足りず、**権限、ネットワーク、認証情報を、そもそも触れないように分けておく**必要があります。

### 開発ペースの議論

9月には、Anthropic の CEO であるダリオ・アモデイ氏が、AI の能力向上を安全対策が追いつくペースで進めるべきだと提案しました。OpenAI のサム・アルトマン氏と、SpaceXAI のイーロン・マスク氏も支持を表明しています。

https://x.com/DarioAmodei/status/2098773920774074715

ただ、その後も新しいモデルは次々と登場しました。競争と安全確認をどう両立するかは、来年も続くテーマになりそうです。

## パーソナルエージェントが出揃った

今年は、主要な AI 企業のパーソナルエージェントが出揃った年でもあります。

| 発表日   | サービス     | 提供元    |
| -------- | ------------ | --------- |
| 5月19日  | Gemini Spark | Google    |
| 8月11日  | Grok Bot     | SpaceXAI  |
| 9月8日   | Muse         | Meta      |
| 9月29日  | dots         | OpenAI    |
| 10月21日 | Claude Duet  | Anthropic |

https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/

https://x.ai/news/introducing-grok-bot

9月14日には、Google の Gemini モデルと協力して開発された「Siri AI」のベータ版も、iOS 27 とともに始まりました。

https://thenextweb.com/news/apple-ios-27-siri-ai-release-icloud-plus-child-safety

私も Muse をメインに、Grok Bot と Claude Duet を使っています。**AI は「質問する相手」から「用事を頼む相手」に変わりつつあります。** 実際に、昨日の記事で紹介したように、映画のチケットは予約から入場まで Grok Bot だけで済みました。

https://noguchy.me/posts/grok-bot-movie-ticket/

## 会社の動き

### SpaceX と xAI

2月2日、SpaceX が Grok を開発する xAI の買収を発表しました。イーロン・マスク氏は、宇宙に AI のデータセンターを作る構想を理由に挙げています。

https://www.engadget.com/ai/elon-musks-spacex-has-acquired-his-ai-company-xai-221617040.html

### Sora の終了

3月24日には、OpenAI が動画アプリ「Sora」の終了を発表しました。公開から約半年での発表です。話題になったサービスでも、続くとは限りません。

https://techcrunch.com/2026/03/24/openais-sora-was-the-creepiest-app-on-your-phone-now-its-shutting-down/

### Anthropic の上場

11月19日、Anthropic が Nasdaq に上場しました。公開価格は1株83ドルで、新規株式公開による調達額は約935億ドルです。

https://www.anthropic.com/news/ipo-close

毎日使っている Claude Code の会社が上場企業になりました。今後は、料金や利用制限の変更を決算と合わせて見ることになりそうです。

## ルール作り

### EU

EU では、8月2日から AI 法の透明性ルールが適用されました。チャットボットは相手が AI だと伝えること、ディープフェイクにはその旨を表示することなどが求められます。

https://digital-strategy.ec.europa.eu/en/news/commission-starts-enforcing-ai-act-rules-and-new-transparency-requirements-2-august

一方で、高リスク AI の規則は延期されました。適用は2027年12月2日から、製品に組み込まれるものは2028年8月2日からです。

https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force

### 日本

日本では、2025年12月に決まった最初の「人工知能基本計画」が、7月14日に早くも改定されました。国の計画を約7か月で見直すほど、変化が速いということだと思います。

https://www8.cao.go.jp/cstp/ai/ai_plan/ai_plan.html

## まとめ

2026年の出来事を並べてみると、次の3つに整理できます。

- AI に任せられる作業が長くなり、日常の用事にも広がった
- 任せる範囲が広がったぶん、権限や隔離の設計が重要になった
- 性能だけでなく、政府の判断や会社の事情でも、使える AI が変わるようになった

**来年は「どのモデルが一番賢いか」に加えて、「どこまで任せるか」と「使えなくなったらどうするか」も考えながら、AI と付き合っていきたいです。**

これで、25日間の Advent Calendar は完走です。読んでいただき、ありがとうございました。
