import type { ScrollAnchor } from "./protocol";

/** 本文の見出しがある行番号（1 始まり）。コードブロック内は数えない */
export function headingLines(lines: string[], bodyStart: number) {
  const result: number[] = [];
  let fence: string | null = null;
  for (let i = bodyStart - 1; i < lines.length; i++) {
    const line = lines[i];
    const mark = /^ {0,3}(`{3,}|~{3,})/.exec(line)?.[1];
    if (fence) {
      if (mark && mark[0] === fence[0] && mark.length >= fence.length)
        fence = null;
    } else if (mark) fence = mark;
    else if (/^ {0,3}#{1,6}\s+\S/.test(line)) result.push(i + 1);
  }
  return result;
}

/** 画面の一番上に見えている行（小数）を、見出しを基準にした位置に直す */
export function toAnchor(
  top: number,
  bodyStart: number,
  lastLine: number,
  headings: number[]
): ScrollAnchor {
  const edges = [bodyStart, ...headings, lastLine + 1];
  const line = Math.min(Math.max(top, bodyStart), lastLine + 1);
  let index = 0;
  while (index < headings.length && headings[index] <= line) index++;
  const from = edges[index];
  const span = edges[index + 1] - from;
  return {
    count: headings.length,
    index,
    fraction: span > 0 ? (line - from) / span : 0,
    ratio: (line - bodyStart) / Math.max(1, lastLine + 1 - bodyStart),
  };
}
