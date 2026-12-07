export interface PostSummary {
  id: string;
  revision: string;
  title: string;
  published: boolean;
  date: string | null;
}

export interface Post {
  id: string;
  source: string;
  revision: string;
}

export interface Rendered {
  problems: string[];
  /** YAML が壊れている間は html / head / key がない */
  html?: string;
  head?: string;
  key?: string;
}

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number
  ) {
    super(message);
  }
}

async function call<T>(method: string, path: string, body?: unknown) {
  let response: Response;
  try {
    response = await fetch(`/__editor/api/${path}`, {
      method,
      ...(body instanceof Blob
        ? { headers: { "content-type": body.type }, body }
        : body !== undefined && {
            headers: { "content-type": "application/json" },
            body: JSON.stringify(body),
          }),
    });
  } catch {
    throw new ApiError(
      "エディタのサーバーに接続できません。ターミナルで pnpm editor が動いているか確認してください。",
      0
    );
  }
  const data = await response.json();
  if (!response.ok) throw new ApiError(data.error, response.status);
  return data as T;
}

export const api = {
  list: () => call<PostSummary[]>("GET", "posts"),
  read: (id: string) => call<Post>("GET", `post?id=${encodeURIComponent(id)}`),
  create: (name: string) => call<Post>("POST", "posts", { name }),
  save: (input: Post & { format: boolean }) => call<Post>("PUT", "post", input),
  render: (id: string, source: string) =>
    call<Rendered>("POST", "render", { id, source }),
  refresh: () => call<object>("POST", "refresh", {}),
  /** 画像を webp / png / jpg にして public/images/<記事名>/ に保存する。名前が重なると -2 などが付く */
  uploadImage: (post: string, name: string, format: string, image: Blob) =>
    call<{ url: string; name: string }>(
      "POST",
      `images?${new URLSearchParams({ post, name, format })}`,
      image
    ),
};
