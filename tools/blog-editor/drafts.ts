import { randomUUID } from "node:crypto";

/**
 * 保存前の内容をプレビューページへ渡すための置き場（メモリのみ）。
 * integration と preview.astro は別のモジュールグラフで読み込まれるため、
 * globalThis を介して共有する。
 */
export interface Draft {
  filePath: string;
  fallbackId: string;
  data: Record<string, unknown>;
  html: string;
  metadata: Record<string, unknown>;
}

const KEY = Symbol.for("noguchy.me/blog-editor/drafts");
const LIMIT = 20;

const scope = globalThis as unknown as Record<
  symbol,
  Map<string, Draft> | undefined
>;
const drafts = (scope[KEY] ??= new Map<string, Draft>());

export function putDraft(draft: Draft) {
  const key = randomUUID();
  drafts.set(key, draft);
  for (const oldest of drafts.keys()) {
    if (drafts.size <= LIMIT) break;
    drafts.delete(oldest);
  }
  return key;
}

export function getDraft(key: string | undefined) {
  return key === undefined ? undefined : drafts.get(key);
}
