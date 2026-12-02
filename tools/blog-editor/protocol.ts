/** エディタ画面（親）とプレビュー（iframe）の間の postMessage */
export type ToPreview =
  | { type: "patch"; html: string }
  | { type: "theme"; theme: "light" | "dark" }
  | { type: "scrollTo"; y: number }
  | { type: "sync"; anchor: ScrollAnchor };

export type FromPreview =
  | { type: "ready"; theme: string | null }
  | { type: "scrolled"; y: number }
  | { type: "unpatchable" };

/** 見出しを目印にしたスクロール位置。count が合わなければ ratio を使う */
export interface ScrollAnchor {
  /** 本文中の見出しの数 */
  count: number;
  /** 何番目の見出しより下にいるか（0 = 最初の見出しより前） */
  index: number;
  /** その見出しから次の見出しまでの割合（0–1） */
  fraction: number;
  /** 記事全体での割合（0–1） */
  ratio: number;
}
