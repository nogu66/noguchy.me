---
title: "「ESP32 iPhone Agent」で iPhone を AI に操作させてみよう ~入門編~"
pubDatetime: 2026-12-19T09:00:00+09:00
featured: false
published: true
tags: ["esp32", "iphone", "manina", "adventcalendar"]
description: "小さな基板（XIAO ESP32S3）を使って AI に iPhone を操作させる「ESP32 iPhone Agent」を試した記録です。必要なもの、仕組み、使ってみた感想をまとめます。"
timezone: "Asia/Tokyo"
---

:::message
本記事のAmazonリンクはAmazonアソシエイトリンクを含みます
:::

[Advent Calendar 2026](/advent-calendar/2026/)の19日目です。

AI に iPhone を操作させる「[ESP32 iPhone Agent](https://github.com/onehumanbeing/esp32-iphone-agent)」を試してみたのでまとめます。

リポジトリはこちら

https://github.com/onehumanbeing/esp32-iphone-agent

**Computer Useが当たり前になったからこそ、これからはPhone Useも来るのだろうと思っています。**

## 必要なもの

- [Manina AI](https://manina.ai/)（アプリ）
- [Seeed Studio XIAO ESP32S3](https://link.amazon/B01fv5Gow)（マイコン）
- [Hagibis USB-C U字 アダプタ](https://link.amazon/B02RHIYPw)
  - これはあってもなくてもいいです
  - あるとiPhone本体から給電するときに便利

### 調達

素材の調達は、みんな大好き**秋月電子通商**です。秋葉原駅から少し歩いたところにあります。

入り口近くにあったこともあり、滞在時間は5分もなかったです。

![秋月電子通商](/images/esp32-iphone-agent/akiduki.jpg)

今回使う**Seeed Studio XIAO ESP32S3**はこちらになります。

![Seeed Studio XIAO ESP32S3](/images/esp32-iphone-agent/seeed-studio-xiao-esp32s3.jpg)

## ESP32 iPhone Agent とは

**ESP32 iPhone Agent**とは、Henry Yuan さんが公開した小さな基板を間に挟んで、AI に iPhone を操作させるオープンソースの仕組みです。

https://github.com/onehumanbeing/esp32-iphone-agent

## 仕組み

仕組みとしては、次の画像のようになります。

![ESP32 iPhone Agent の仕組み](/images/esp32-iphone-agent/ep32-iphon-agent.png)

iPhoneアプリ（今回は、**Manina AI**）がXIAOを中継して、iPhone画面をミラーリングで送ります。それを元に、iPhoneアプリ（AI）が操作を決めて、XIAOに送ることでマウスのようにスワイプとタップで操作します。

## 基板に書き込む

今回はここから試したので、特に困ったことはありませんでした。

**ただし、インストールのページがとてもわかりやすかったです。インストールの完了率や操作の誘導等で参考になるものは多かったです。そのため、独自のアプリを作る際には、取り入れていきたいと感じました。**

![ボードのファームウェアをインストール](/images/esp32-iphone-agent/install-board-firmware.png)

https://manina.ai/install

## 感想

### キーボード入力

まずは入力面です。日英が混ざるような文章との相性が微妙だなと感じました。原因としては、フリック画面との相性が悪いことが挙げられます。

もしも、自作するのであれば、キーボードも一緒に実装すると、操作のコントロールが向上するかと思いました。

### タップ・スワイプ

一方で、タップやスワイプ作業は全く問題がないと感じました。少し速度の遅さはあるものの、間違いなく操作してくれています。

ここは、アプリ側を育てることで解消すると思います。

## まとめ

ミーハー心から始めたESP32による、iPhone Useでしたが、学びや上手くいかないことが多く、もう少し精度を上げられるように尽力しようと思いました。

https://x.com/_nogu66
