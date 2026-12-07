import type { IncomingMessage } from "node:http";

/**
 * エディタ画面は 127.0.0.1、プレビューは localhost で開く。
 * オリジンを分けることで、記事に埋め込んだ外部スクリプト（X・Gist など）が
 * プレビュー内で動いても、保存 API には届かないようにしている。
 */
export const EDITOR_HOST = "127.0.0.1";
export const PREVIEW_HOST = "localhost";

type Request = Pick<IncomingMessage, "method" | "headers" | "url"> & {
  socket: { remoteAddress?: string; localPort?: number };
};

const LOOPBACK = new Set(["127.0.0.1", "::1", "::ffff:127.0.0.1"]);

export function isLoopback(req: Request) {
  return LOOPBACK.has(req.socket.remoteAddress ?? "");
}

/** API を呼べるのは、この Mac で開いたエディタ画面だけ。拒否する理由を返す */
export function rejectReason(req: Request): string | null {
  const { headers } = req;
  const host = `${EDITOR_HOST}:${req.socket.localPort}`;

  if (!isLoopback(req)) return "ローカル以外からは利用できません。";
  // Host を固定して DNS リバインディングを防ぐ
  if (headers.host !== host) return "エディタ画面から操作してください。";

  const fetchSite = headers["sec-fetch-site"];
  if (fetchSite && fetchSite !== "same-origin")
    return "エディタ画面から操作してください。";

  const origin = headers.origin;
  if (origin !== undefined && origin !== `http://${host}`)
    return "エディタ画面から操作してください。";

  if (req.method !== "GET") {
    if (origin === undefined) return "エディタ画面から操作してください。";
    // JSON か画像を必須にして、フォーム送信などプリフライトなしの書き込みを防ぐ
    const type = headers["content-type"] ?? "";
    const isImageUpload =
      /^image\/[\w.+-]+$/.test(type) &&
      new URL(req.url ?? "/", "http://x").pathname === "/__editor/api/images";
    if (type !== "application/json" && !isImageUpload)
      return "JSON形式で送信してください。";
  }
  return null;
}
