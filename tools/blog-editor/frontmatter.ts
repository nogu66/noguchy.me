import { isMap, isScalar, parseDocument } from "yaml";

/** 本文のテキストに対する 1 か所の置き換え */
export interface TextChange {
  from: number;
  to: number;
  insert: string;
}

export interface Fields {
  title: string;
  description: string;
  tags: string[];
  pubDatetime: string;
  published: boolean;
}

const BLOCK = /^(﻿?---\r?\n)([\s\S]*?\r?\n)?---(?:\r?\n|$)/;

function locate(source: string) {
  const match = BLOCK.exec(source);
  if (!match) return null;
  const yaml = match[2] ?? "";
  return { yaml, start: match[1].length, end: match[0].length };
}

function parse(yaml: string) {
  const document = parseDocument(yaml);
  if (document.errors.length) return null;
  if (document.contents !== null && !isMap(document.contents)) return null;
  return document;
}

/** 記事情報の範囲（折りたたみ表示に使う） */
export function frontmatterEnd(source: string) {
  return locate(source)?.end ?? 0;
}

export function readFields(source: string): Fields | null {
  const block = locate(source);
  const document = block && parse(block.yaml);
  if (!document) return null;
  const data = document.toJS() ?? {};
  const pubDatetime = document.get("pubDatetime", true);
  return {
    title: String(data.title ?? ""),
    description: String(data.description ?? ""),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    pubDatetime:
      isScalar(pubDatetime) && pubDatetime.source
        ? pubDatetime.source
        : String(data.pubDatetime ?? ""),
    published: data.published === true,
  };
}

/**
 * 1 項目だけを書き換える変更を作る。YAML 全体を書き出し直すと、ほかの項目の
 * 引用符・改行・コメントまで変わってしまうため、値の範囲だけを置き換える。
 */
export function fieldChange<K extends keyof Fields>(
  source: string,
  key: K,
  value: Fields[K]
): TextChange | null {
  const block = locate(source);
  const document = block && parse(block.yaml);
  if (!block || !document) return null;

  const text = serialize(key, value);
  const pair = isMap(document.contents)
    ? document.contents.items.find(
        item => isScalar(item.key) && item.key.value === key
      )
    : undefined;

  if (!pair) {
    const at = block.start + block.yaml.length;
    const eol = block.yaml.includes("\r\n") ? "\r\n" : "\n";
    return { from: at, to: at, insert: `${key}: ${text}${eol}` };
  }

  const keyEnd = (pair.key as { range: [number, number, number] }).range[1];
  const node = pair.value as { range?: [number, number, number] } | null;
  if (!node?.range) return null;
  // コロンの直後から値の終わりまで。行末のコメントは残す
  const colon = block.yaml.indexOf(":", keyEnd);
  const valueEnd = Math.max(colon + 1, node.range[1]);
  const trailing = /\s*$/.exec(block.yaml.slice(colon + 1, valueEnd))![0];
  return {
    from: block.start + colon + 1,
    to: block.start + Math.max(colon + 1, valueEnd - trailing.length),
    insert: ` ${text}`,
  };
}

function serialize(key: keyof Fields, value: Fields[keyof Fields]) {
  if (Array.isArray(value))
    return `[${value.map(item => JSON.stringify(item)).join(", ")}]`;
  if (key === "pubDatetime" || typeof value === "boolean") return String(value);
  return JSON.stringify(value);
}

/** `2026-12-01T09:00:00+09:00` などを、日時入力欄（日本時間）の値に変換する */
export function toDatetimeInput(value: string) {
  // YAML の日時はタイムゾーンを省くと UTC とみなされる
  const zoned = /T.*(Z|[+-]\d{2}:?\d{2})$/.test(value) || !value.includes("T");
  const date = new Date(zoned ? value : `${value}Z`);
  if (Number.isNaN(date.getTime())) return "";
  return new Date(date.getTime() + 9 * 3600_000).toISOString().slice(0, 16);
}

export function fromDatetimeInput(value: string) {
  return `${value.length === 16 ? `${value}:00` : value}+09:00`;
}
