import { describe, expect, it } from "vitest";
import { rejectReason } from "./guard";

const request = (
  method: string,
  headers: Record<string, string | undefined> = {},
  remoteAddress = "127.0.0.1",
  url = "/__editor/api/post"
) => ({
  method,
  url,
  headers: {
    host: "127.0.0.1:4325",
    ...(method !== "GET" && {
      origin: "http://127.0.0.1:4325",
      "content-type": "application/json",
    }),
    ...headers,
  },
  socket: { remoteAddress, localPort: 4325 },
});

describe("API を呼べる相手", () => {
  it("エディタ画面からの読み書きは通す", () => {
    expect(rejectReason(request("GET"))).toBeNull();
    expect(
      rejectReason(request("PUT", { "sec-fetch-site": "same-origin" }))
    ).toBeNull();
  });

  it("画像の貼り付けは画像として受け取る", () => {
    expect(
      rejectReason(
        request(
          "POST",
          { "content-type": "image/png" },
          undefined,
          "/__editor/api/images?post=a.md&name=b"
        )
      )
    ).toBeNull();
  });

  it.each([
    [
      "画像の送信先以外への画像",
      request("PUT", { "content-type": "image/png" }),
    ],
    ["ほかの端末", request("PUT", {}, "192.168.1.5")],
    ["DNS リバインディング", request("GET", { host: "evil.test:4325" })],
    ["プレビュー", request("PUT", { origin: "http://localhost:4325" })],
    ["プレビューの Host", request("GET", { host: "localhost:4325" })],
    ["別のポート", request("PUT", { origin: "http://127.0.0.1:3000" })],
    ["外部サイト", request("PUT", { origin: "https://evil.test" })],
    [
      "外部サイトからの GET",
      request("GET", { "sec-fetch-site": "cross-site" }),
    ],
    ["sandbox の iframe", request("PUT", { origin: "null" })],
    ["Origin なしの書き込み", request("PUT", { origin: undefined })],
    ["フォーム送信", request("POST", { "content-type": "text/plain" })],
  ])("%s からは拒否する", (_, req) => {
    expect(rejectReason(req)).not.toBeNull();
  });
});
