import { describe, expect, it } from "vitest";
import { changedRange, needsFullLoad } from "./blocks";
import {
  fieldChange,
  type Fields,
  frontmatterEnd,
  fromDatetimeInput,
  readFields,
  toDatetimeInput,
} from "./frontmatter";
import { headingLines, toAnchor } from "./outline";

const SOURCE = `---
# コメント
title: "タイトル" # 行末
pubDatetime: 2026-12-01T09:00:00+09:00
tags:
  [
    "astro",
    "vercel",
  ]
published: false
description: >
  折り返した
  概要
timezone: 'Asia/Tokyo'
---

title: 本文の行
`;

function set<K extends keyof Fields>(source: string, key: K, value: Fields[K]) {
  const change = fieldChange(source, key, value)!;
  return source.slice(0, change.from) + change.insert + source.slice(change.to);
}

describe("記事情報の編集", () => {
  it("値を読み取る", () => {
    expect(readFields(SOURCE)).toEqual({
      title: "タイトル",
      description: "折り返した 概要\n",
      tags: ["astro", "vercel"],
      pubDatetime: "2026-12-01T09:00:00+09:00",
      published: false,
    });
  });

  it("変えた項目のほかは 1 文字も変えない", () => {
    expect(set(SOURCE, "title", '"引用": #1')).toBe(
      SOURCE.replace('"タイトル"', '"\\"引用\\": #1"')
    );
    expect(set(SOURCE, "published", true)).toBe(
      SOURCE.replace("published: false", "published: true")
    );
    expect(set(SOURCE, "tags", ["a", "b, c"])).toBe(
      SOURCE.replace(
        'tags:\n  [\n    "astro",\n    "vercel",\n  ]',
        'tags: ["a", "b, c"]'
      )
    );
    expect(set(SOURCE, "description", "一行")).toBe(
      SOURCE.replace(">\n  折り返した\n  概要", '"一行"')
    );
  });

  it.each([
    ["値が空", "---\ntitle:\ntags: []\n---\n"],
    ["項目がない", "---\ntags: []\n---\n"],
    ["空の記事情報", "---\n---\n"],
    ["ブロック形式のタグ", "---\ntags:\n  - a\n  - b\ntitle: x\n---\n本文"],
    ["CRLF", "---\r\ntitle: x\r\ntags: []\r\n---\r\n本文"],
  ])("%sでも読み直せる形に書き換える", (_, source) => {
    const next = set(set(source, "title", "新"), "tags", ["x", "y"]);
    expect(readFields(next)).toMatchObject({ title: "新", tags: ["x", "y"] });
    expect(next.slice(frontmatterEnd(next))).toBe(
      source.slice(frontmatterEnd(source))
    );
  });

  it("YAML が壊れている・ないときは触らない", () => {
    for (const source of [
      '---\ntitle: "\n---\n',
      "本文だけ",
      "---\n- a\n---\n",
    ]) {
      expect(readFields(source)).toBeNull();
      expect(fieldChange(source, "title", "x")).toBeNull();
    }
  });

  it("日時を日本時間の入力欄と相互に変換する", () => {
    expect(toDatetimeInput("2026-12-01T09:00:00+09:00")).toBe(
      "2026-12-01T09:00"
    );
    expect(toDatetimeInput("2026-12-01T00:00:00.000Z")).toBe(
      "2026-12-01T09:00"
    );
    expect(toDatetimeInput("2026-12-01T00:00:00")).toBe("2026-12-01T09:00");
    expect(toDatetimeInput("2026-12-01")).toBe("2026-12-01T09:00");
    expect(toDatetimeInput("{{DATETIME}}")).toBe("");
    expect(fromDatetimeInput("2026-12-01T09:00")).toBe(
      "2026-12-01T09:00:00+09:00"
    );
  });
});

describe("プレビューの差分", () => {
  it.each([
    [
      ["a", "b", "c"],
      ["a", "x", "c"],
      [1, 2, 2],
    ],
    [
      ["a", "b"],
      ["a", "x", "b"],
      [1, 1, 2],
    ],
    [
      ["a", "a", "a"],
      ["a", "a"],
      [2, 3, 2],
    ],
    [[], ["a"], [0, 0, 1]],
    [["a"], ["a"], [1, 1, 1]],
  ])("%j → %j", (before, after, [start, beforeEnd, afterEnd]) => {
    expect(changedRange(before, after)).toEqual({ start, beforeEnd, afterEnd });
  });

  it("差分では再現できない内容を見分ける", () => {
    expect(needsFullLoad('<script src="https://gist.github.com/a.js">')).toBe(
      true
    );
    expect(needsFullLoad('<img __ASTRO_IMAGE_="{}">')).toBe(true);
    expect(needsFullLoad("<p>&lt;script&gt;</p>")).toBe(false);
  });
});

describe("スクロール位置", () => {
  const lines = [
    "---",
    "---",
    "# 一",
    "```",
    "# コード",
    "```",
    "本文",
    "## 二",
    "末尾",
  ];

  it("コードブロックの中を見出しとして数えない", () => {
    expect(headingLines(lines, 3)).toEqual([3, 8]);
  });

  it("見出しの間の割合で表す", () => {
    expect(toAnchor(5.5, 3, 9, [3, 8])).toMatchObject({
      count: 2,
      index: 1,
      fraction: 0.5,
    });
    expect(toAnchor(1, 3, 9, [5])).toMatchObject({
      index: 0,
      fraction: 0,
      ratio: 0,
    });
    expect(toAnchor(99, 3, 9, [3, 8])).toMatchObject({
      index: 2,
      fraction: 1,
      ratio: 1,
    });
  });
});
