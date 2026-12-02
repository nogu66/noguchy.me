/** 前回と今回のブロック列を比べ、入れ替えが必要な範囲だけを返す */
export function changedRange(before: string[], after: string[]) {
  const limit = Math.min(before.length, after.length);
  let start = 0;
  while (start < limit && before[start] === after[start]) start++;
  let tail = 0;
  while (
    tail < limit - start &&
    before[before.length - 1 - tail] === after[after.length - 1 - tail]
  )
    tail++;
  return {
    start,
    beforeEnd: before.length - tail,
    afterEnd: after.length - tail,
  };
}

/**
 * 部分更新では本番と同じ結果にならない HTML か。
 * - script（Gist など）は、ページの解析中でないと実行されない
 * - __ASTRO_IMAGE_ は、サーバー側でしか実際の画像に置き換わらない
 */
export function needsFullLoad(html: string) {
  return /<script[\s>]/i.test(html) || html.includes("__ASTRO_IMAGE_");
}
