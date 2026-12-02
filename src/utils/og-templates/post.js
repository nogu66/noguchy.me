import satori from "satori";
import fs from "node:fs";
import path from "node:path";
import { SITE } from "@/config";
import loadGoogleFonts from "../loadGoogleFont";

// OGP画像サイズ
const OGP_WIDTH = 1200;
const OGP_HEIGHT = 630;

// サイトの OGP（public/ogp.png）と同じフレーム
const FRAME_GRADIENT = "linear-gradient(135deg, #0fa6ad 0%, #7de7c4 100%)";
const FRAME_INSET = 35;
const CARD_RADIUS = 40;
const INK = "#0b1c33";

// アバター画像をBase64エンコード（キャッシュ）
let cachedAvatarBase64 = null;

function getAvatarBase64() {
  if (cachedAvatarBase64) return cachedAvatarBase64;
  const avatarPath = path.join(process.cwd(), "public", "profile.png");
  const imageBuffer = fs.readFileSync(avatarPath);
  cachedAvatarBase64 = `data:image/png;base64,${imageBuffer.toString("base64")}`;
  return cachedAvatarBase64;
}

// タイトル省略処理
function truncateTitle(title, maxLength = 60) {
  if (title.length <= maxLength) return title;
  return title.slice(0, maxLength - 1) + "...";
}

export default async post => {
  const title = truncateTitle(post.data.title);
  const author = SITE.author;
  const domain = new URL(SITE.website).hostname;

  return satori(
    {
      type: "div",
      props: {
        style: {
          width: "100%",
          height: "100%",
          display: "flex",
          padding: FRAME_INSET,
          backgroundImage: FRAME_GRADIENT,
          fontFamily: "Noto Sans JP",
        },
        children: {
          type: "div",
          props: {
            style: {
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "40px 48px 36px",
              borderRadius: CARD_RADIUS,
              background: "#ffffff",
              color: INK,
            },
            children: [
              {
                type: "div",
                props: {
                  style: {
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                  },
                  children: {
                    type: "p",
                    props: {
                      style: {
                        fontSize: 64,
                        fontWeight: "bold",
                        textAlign: "center",
                        lineHeight: 1.3,
                        wordBreak: "break-word",
                      },
                      children: title,
                    },
                  },
                },
              },
              {
                type: "div",
                props: {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: 36,
                    fontWeight: "bold",
                  },
                  children: [
                    {
                      type: "div",
                      props: {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          gap: 20,
                        },
                        children: [
                          {
                            type: "img",
                            props: {
                              src: getAvatarBase64(),
                              width: 88,
                              height: 88,
                              style: { borderRadius: 9999 },
                            },
                          },
                          { type: "span", props: { children: author } },
                        ],
                      },
                    },
                    { type: "span", props: { children: domain } },
                  ],
                },
              },
            ],
          },
        },
      },
    },
    {
      width: OGP_WIDTH,
      height: OGP_HEIGHT,
      embedFont: true,
      fonts: await loadGoogleFonts(title + author + domain),
    }
  );
};
