---
title: "基板を発注する前に JLCPCB を調べてみた"
pubDatetime: 2026-12-21T09:00:00+09:00
featured: false
published: true
tags: ["adventcalendar", "電子工作", "PCB", "JLCPCB"]
description: "自作基板の発注先としてよく名前を聞く JLCPCB について、どんな会社か、値段の仕組み、実装サービス（PCBA）、日本への配送までを発注前に調べてまとめました。"
timezone: "Asia/Tokyo"
---

[Advent Calendar 2026](/advent-calendar/2026/)の21日目です。

## はじめに

ここ数日、[ESP32 iPhone Agent](/posts/esp32-iphone-agent/) で XIAO ESP32S3 を触っていました。ブレッドボードやジャンパワイヤーで配線していると、「そろそろ自分で基板を作ってみたいな」と思うようになりました。

基板の発注先を調べると、必ずと言っていいほど名前が出てくるのが **JLCPCB** です。「5枚で2ドル」という話はよく聞きますが、どんな会社なのか、本当にその値段で届くのかはよく知りませんでした。そこで、発注する前に調べてみました。

:::message
数字や日付は 2026年12月21日時点で、公式サイトや報道で確認できたものです。料金や送料はよく変わるので、実際に発注するときは公式サイトの見積もり画面で確認してください。
:::

## JLCPCB とは

JLCPCB は、中国・深圳を拠点とするプリント基板（PCB）の製造サービスです。

- **2006年11月15日**に創業（[JLCPCB の17周年リリース](https://journalofcyberpolicy.com/?p=167857)）
- 公式サイトでは、**180以上の国と地域**に対応しているとしています（[About Us](https://jlcpcb.com/about-us)）
- 運営元の JLC Technology Group は、**2026年8月4日に深圳証券取引所のメインボードに上場**しました（[深圳証券取引所](https://www.szse.cn/English/about/news/listings/t20260804_622000.html)、[law.asia](https://law.asia/jlc-shenzhen-ipo/)）

上場で調達した額は約46.9億元（約6.95億ドル）と報じられています。ホビー向けの格安基板屋さんというイメージでしたが、思っていたよりずっと大きな会社でした。

### 基板だけではない

調べてみると、基板の製造以外にもいろいろなサービスを持っています（[About Us](https://jlcpcb.com/about-us)）。

| サービス                        | 内容                                         |
| ------------------------------- | -------------------------------------------- |
| [EasyEDA](https://easyeda.com/) | ブラウザで使える回路図・基板設計ツール       |
| JLCPCB                          | 基板の製造、部品の実装（PCBA）、メタルマスク |
| [LCSC](https://www.lcsc.com/)   | 電子部品の通販                               |
| [JLC3DP](https://jlc3dp.com/)   | 3Dプリント（SLA / SLS / MJF / FDM など）     |
| JLCCNC                          | CNC 切削、板金加工                           |
| JLCMC                           | ネジなどの機械部品                           |

設計ツール（EasyEDA）で回路を描き、部品（LCSC）を選び、基板（JLCPCB）を作り、ケース（JLC3DP）まで頼めるようになっています。ハードウェアを作る流れ全体をひとつの会社で囲い込んでいるのが特徴だと感じました。

### 日本向けにも力を入れている

日本の展示会にも出展しています。

- **NEPCON JAPAN 2026**（2026年1月21〜23日、東京ビッグサイト）（[JLCPCB ニュース](https://jlcpcb.com/news/nepcon-japan-2026)）
- **JPCA Show 2026**（2026年6月10〜12日、東京ビッグサイト）（[JLCPCB ニュース](https://jlcpcb.com/news/jpca-show-2026-jlcpcb)）

公式サイトには日本語ページや日本向けのキャンペーンページ（[pcb campaign](https://jlcpcb.com/jp/pcb-campaign)）もあり、日本の個人や企業を顧客として意識していることがわかります。

## 値段の仕組み

### 「5枚で2ドル」の条件

よく聞く「5枚で2ドル」は、次の条件を満たす場合の最安値です（[ヘルプセンター](https://jlcpcb.com/help/article/How-do-I-place-an-order)）。

- **2層**基板
- サイズが **10cm × 10cm 以内**
- 枚数は **5枚**

これより大きい基板や、4層以上の基板になると値段は上がります。また、これは**基板そのものの値段**で、送料は別です。

### 2026年は値上げもあった

2026年は、基板の材料の価格改定が続きました。

- **2026年6月26日**から、FR4、FPC（フレキシブル基板）、アルミ、銅、Rogers、テフロンなどの材料で価格を調整（[JLCPCB ニュース](https://jlcpcb.com/news/jlcpcb-pcb-pricing-notice)）
- **2026年8月**には、FR4 の大口注文（50m² 超を含む）の割引をやめ、すべて標準の料金に統一（[JLCPCB ニュース](https://jlcpcb.com/news/jlcpcb-fr4-pcb-price-adjustment-august2026)）

個人で数枚だけ頼むぶんには影響は小さそうですが、「いつでも同じ値段」ではないことは覚えておきたいです。

## 部品の実装（PCBA）も頼める

JLCPCB では、基板を作るだけでなく、**部品をはんだ付けした状態で届けてもらう**こともできます。これを PCBA（PCB Assembly）と呼びます。

実装に使う部品は、LCSC の在庫から選びます。部品は大きく2種類に分かれていて、これが値段に効いてきます（[PCB Assembly FAQs](https://jlcpcb.com/help/article/PCB-Assembly-FAQs)）。

| 種類           | 説明                                                                   | 追加料金               |
| -------------- | ---------------------------------------------------------------------- | ---------------------- |
| Basic Parts    | 抵抗やコンデンサなど、よく使う部品。実装機にあらかじめセットされている | かからない             |
| Extended Parts | それ以外の部品。作業者が手でフィーダー（部品供給装置）にセットする     | 部品の種類ごとにかかる |

つまり、**Basic Parts だけで回路を組むと安く済む**ということです。抵抗やコンデンサの値を決めるときに、Basic Parts にある値から選ぶのがコツのようです。

Extended Parts の料金は時期によって変わっていて、以前は1種類あたり3ドルでしたが、2026年1月時点の情報では1.5ドルになっています（[techoverflow](https://techoverflow.net/2024/04/09/jlcpcb-pcba-assembly-price-overview/)）。

また、実装には **Economic** と **Standard** の2つのプランがあります。ESP32 のモジュールや WS2812 系の LED など、部品によっては Standard でしか実装できないものもあるそうです（[techoverflow](https://techoverflow.net/2024/04/09/jlcpcb-pcba-assembly-price-overview/)、[料金ページ](https://jlcpcb.com/help/article/pcb-assembly-price)）。ESP32 を載せたい自分には関係のある話でした。

:::message alert
料金の区分や金額はよく変わります。最終的な金額は、見積もり画面に部品表（BOM）と部品配置データ（CPL）をアップロードして確認するのが確実です。
:::

## 日本への配送

### 届くまでの日数

公式の FAQ に載っている目安は次のとおりです（[Shipping Methods and Delivery Time](https://jlcpcb.com/help/article/Shipping-Methods-and-Delivery-Time)）。

| 配送方法       | 目安        |
| -------------- | ----------- |
| DHL            | 3〜5営業日  |
| EMS            | 7〜15営業日 |
| 航空便（書留） | 2〜4週間    |

これは過去の実績から出した目安で、保証ではありません。年末年始や中国の祝日（春節など）は、製造も配送も止まることがあるので注意が必要です。

### 送料は見積もり画面で確認

送料は重さ、配送先、配送方法で決まり、見積もり画面で配送先を選ぶと表示されます（[How much does shipping cost](https://jlcpcb.com/help/article/76-How-much-does-shipping-cost)）。基板が2ドルでも、送料のほうが高くなることは普通にあるので、合計金額で比べるのが大事です。

また、**関税や輸入消費税は送料とは別**で、JLCPCB 側では計算できないとされています（[Do you ship boards to my country](https://jlcpcb.com/help/article/do-you-ship-boards-to-my-country)）。

## 調べてみてわかったこと

1. **思っていたより大きな会社**: 2026年に上場していて、基板だけでなく設計ツールから3Dプリントまで扱っている
2. **「5枚で2ドル」には条件がある**: 2層・10cm角以内・5枚。送料は別
3. **実装まで頼むなら Basic Parts を意識する**: 部品の選び方で値段が大きく変わる
4. **値段は変わる**: 2026年も材料の値上げがあった。最新の金額は見積もり画面で確認する

設計ツールの EasyEDA から直接発注できるので、回路設計の経験が少なくても始めやすそうです。

## おわりに

調べているうちに、だんだん実際に頼んでみたくなってきました。次は、ESP32 iPhone Agent 用の小さな基板を EasyEDA で設計して、JLCPCB に発注してみるつもりです。届いたらまた記事にします。
