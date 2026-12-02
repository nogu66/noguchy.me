import { changedRange, needsFullLoad } from "./blocks";
import type { FromPreview, ScrollAnchor, ToPreview } from "./protocol";

// PostDetails のインラインスクリプトが定義するグローバル関数
declare global {
  interface Window {
    addHeadingLinks(): void;
    attachCopyButtons(): void;
  }
}

const EDITOR_ORIGIN = `http://127.0.0.1:${location.port}`;
const article = document.querySelector<HTMLElement>("#article")!;

let current: string[] | null = null;

const post = (message: FromPreview) =>
  window.parent.postMessage(message, EDITOR_ORIGIN);

window.addEventListener("message", event => {
  if (event.origin !== EDITOR_ORIGIN || event.source !== window.parent) return;
  const message = event.data as ToPreview;
  switch (message.type) {
    case "patch":
      return patch(message.html);
    case "theme":
      document.dispatchEvent(
        new CustomEvent("theme:set", { detail: message.theme })
      );
      return;
    case "scrollTo":
      return jump(message.y);
    case "sync":
      return jump(anchorToY(message.anchor));
  }
});

function jump(y: number) {
  window.scrollTo({ top: y, behavior: "instant" });
}

/** 変わったブロックだけを差し替え、埋め込みや図の再読み込みを避ける */
function patch(html: string) {
  const next = toBlocks(html);
  const markers = blockMarkers();
  if (current === null) {
    // 最初の 1 回は、サーバーが描画した内容と同じもの
    if (needsFullLoad(html) || markers.length !== next.length)
      return post({ type: "unpatchable" });
    current = next;
    return;
  }
  if (needsFullLoad(html) || markers.length !== current.length)
    return post({ type: "unpatchable" });

  const { start, beforeEnd, afterEnd } = changedRange(current, next);
  if (start === beforeEnd && start === afterEnd) return;

  const end = markers[beforeEnd] ?? null;
  const opened: boolean[] = [];
  for (let node: ChildNode | null = markers[start] ?? null; node !== end; ) {
    const following: ChildNode | null = node!.nextSibling;
    if (node instanceof HTMLElement) opened.push(...detailsState(node));
    node!.remove();
    node = following;
  }

  const template = document.createElement("template");
  template.innerHTML = next
    .slice(start, afterEnd)
    .map(block => `<!--block-->${block}`)
    .join("\n");
  const details = template.content.querySelectorAll("details");
  // 編集中に折りたたみが閉じてしまわないよう、開閉の状態を引き継ぐ
  if (details.length === opened.length)
    details.forEach((element, i) => (element.open = opened[i]));
  article.insertBefore(template.content, end);
  current = next;

  // 以降は記事ページの初期化と同じもの（処理済みの要素は飛ばされる）
  window.addHeadingLinks();
  window.attachCopyButtons();
  document.dispatchEvent(new Event("astro:page-load"));
}

function toBlocks(html: string) {
  const template = document.createElement("template");
  template.innerHTML = html;
  return [...template.content.childNodes]
    .filter(node => node.nodeType !== Node.TEXT_NODE)
    .map(node =>
      node instanceof Element
        ? node.outerHTML
        : `<!--${(node as Comment).data}-->`
    );
}

function blockMarkers() {
  return [...article.childNodes].filter(
    node => node instanceof Comment && node.data === "block"
  );
}

function detailsState(element: HTMLElement) {
  const inner = [...element.querySelectorAll("details")];
  const all =
    element instanceof HTMLDetailsElement ? [element, ...inner] : inner;
  return all.map(details => details.open);
}

function anchorToY({ count, index, fraction, ratio }: ScrollAnchor) {
  const toY = (rect: DOMRect, edge: "top" | "bottom") =>
    rect[edge] + window.scrollY;
  const box = article.getBoundingClientRect();
  const top = toY(box, "top");
  const bottom = toY(box, "bottom");
  const headings = [
    ...article.querySelectorAll("h1, h2, h3, h4, h5, h6"),
  ].filter(heading => heading.id !== "footnote-label");

  const offset = 24;
  if (headings.length !== count) return top + (bottom - top) * ratio - offset;
  if (index === 0 && fraction === 0) return 0;

  const edges = [
    top,
    ...headings.map(h => toY(h.getBoundingClientRect(), "top")),
    bottom,
  ];
  const from = edges[index];
  const to = Math.max(from, edges[index + 1]);
  return from + (to - from) * fraction - offset;
}

// プレビュー内のリンクは別タブで開く（ページ内リンクを除く）
document.addEventListener(
  "click",
  event => {
    const link = (event.target as Element).closest?.("a");
    const href = link?.getAttribute("href");
    if (!link || !href || href.startsWith("#")) return;
    event.preventDefault();
    event.stopPropagation();
    window.open(link.href, "_blank", "noopener");
  },
  { capture: true }
);

document.addEventListener("keydown", event => {
  // プレビューにフォーカスがあるとき、ブラウザのページ保存を開かない
  if ((event.metaKey || event.ctrlKey) && event.key === "s")
    event.preventDefault();
});

let scheduled = false;
document.addEventListener("scroll", () => {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    scheduled = false;
    post({ type: "scrolled", y: window.scrollY });
  });
});

function ready() {
  post({
    type: "ready",
    theme: document.documentElement.dataset.theme ?? null,
  });
}
if (document.readyState === "complete") ready();
else window.addEventListener("load", ready);
