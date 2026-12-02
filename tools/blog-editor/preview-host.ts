import { needsFullLoad } from "./blocks";
import type { FromPreview, ScrollAnchor, ToPreview } from "./protocol";

const ORIGIN = `http://localhost:${location.port}`;

interface Content {
  key: string;
  html: string;
  head: string;
}

interface Frame {
  element: HTMLIFrameElement;
  ready: boolean;
  patchable: boolean;
  /** サーバーが描画した内容 */
  loaded: Content;
  /** いま表示している内容 */
  shown: Content;
}

/**
 * プレビューの iframe を管理する。本文の変更は差分だけを送り、差分では本番と
 * 同じにならない変更は、裏で読み込み終えてから差し替える（ちらつきを防ぐ）。
 */
export function createPreview(container: HTMLElement, theme: () => string) {
  let active: Frame | null = null;
  let loading: Frame | null = null;
  let latest: Content | null = null;
  let scrollY = 0;

  const send = (frame: Frame, message: ToPreview) =>
    frame.element.contentWindow?.postMessage(message, ORIGIN);

  function load(content: Content) {
    loading?.element.remove();
    const element = document.createElement("iframe");
    element.title = "記事のプレビュー";
    element.src = `${ORIGIN}/__editor/preview/${content.key}`;
    element.allow = "fullscreen";
    element.className = "loading";
    loading = {
      element,
      ready: false,
      patchable: !needsFullLoad(content.html),
      loaded: content,
      shown: content,
    };
    container.append(element);
  }

  function update(frame: Frame) {
    const content = latest;
    if (!content || content.key === frame.shown.key) return;
    const { html, head } = frame.shown;
    if (content.html === html && content.head === head) return;
    if (
      !frame.patchable ||
      content.head !== head ||
      needsFullLoad(content.html)
    )
      return load(content);
    frame.shown = content;
    send(frame, { type: "patch", html: content.html });
  }

  window.addEventListener("message", event => {
    if (event.origin !== ORIGIN) return;
    const frame = [loading, active].find(
      item => item && item.element.contentWindow === event.source
    );
    if (!frame) return;
    const message = event.data as FromPreview;

    if (message.type === "ready" && frame === loading) {
      if (message.theme !== theme()) {
        // 図（mermaid）の配色は読み込み時に決まるため、合わせてから読み直す
        send(frame, { type: "theme", theme: theme() as "light" | "dark" });
        setTimeout(() => loading === frame && load(frame.loaded), 50);
        return;
      }
      frame.ready = true;
      if (frame.patchable)
        send(frame, { type: "patch", html: frame.loaded.html });
      send(frame, { type: "scrollTo", y: scrollY });
      active?.element.remove();
      active = frame;
      loading = null;
      frame.element.className = "";
      update(frame);
    } else if (frame === active) {
      if (message.type === "scrolled") scrollY = message.y;
      if (message.type === "unpatchable") {
        frame.patchable = false;
        // 差分を送った後なら表示が古いままなので、読み込み直す
        if (latest && frame.shown.key !== frame.loaded.key) load(latest);
      }
    }
  });

  return {
    show(content: Content, force = false) {
      latest = content;
      if (force || (!active && !loading)) load(content);
      else if (active && !loading) update(active);
    },
    /** 別の記事を開くとき */
    reset() {
      scrollY = 0;
      active?.element.remove();
      loading?.element.remove();
      active = loading = latest = null;
    },
    sync(anchor: ScrollAnchor) {
      if (active?.ready) send(active, { type: "sync", anchor });
    },
    setTheme() {
      const target = loading ?? active;
      if (!target) return;
      send(target, { type: "theme", theme: theme() as "light" | "dark" });
    },
  };
}
