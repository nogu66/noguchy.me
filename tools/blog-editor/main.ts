import { api, ApiError, type Post, type PostSummary } from "./api";
import { createCodeEditor } from "./code-editor";
import {
  fieldChange,
  type Fields,
  fromDatetimeInput,
  frontmatterEnd,
  readFields,
  toDatetimeInput,
} from "./frontmatter";
import { headingLines, toAnchor } from "./outline";
import { createPreview } from "./preview-host";
import { ariaShortcut, formats, shortcutLabel } from "./formatting";
import { snippets } from "./snippets";

const $ = <T extends HTMLElement = HTMLElement>(id: string) =>
  document.getElementById(id) as T;

/** ブラウザに置くのは表示の好みと、未保存の内容の退避だけ（使えなくても動く） */
const storage = {
  get(key: string) {
    try {
      return localStorage.getItem(`blog-editor:${key}`);
    } catch {
      return null;
    }
  },
  set(key: string, value: string | null) {
    try {
      if (value === null) localStorage.removeItem(`blog-editor:${key}`);
      else localStorage.setItem(`blog-editor:${key}`, value);
    } catch {
      // 退避できなくても編集は続けられる
    }
  },
};

interface Current {
  id: string;
  /** 編集の土台にしたファイルのハッシュ */
  revision: string;
  /** その時点の内容（改行は LF） */
  saved: string;
  eol: "\n" | "\r\n";
  /** 外部で更新されたファイルの内容。null は削除・移動 */
  external?: Post | null;
}

let current: Current | null = null;
let posts: PostSummary[] = [];
let problems: string[] = [];
let saving = false;
let opening = 0;

const root = document.documentElement;
const form = $<HTMLFormElement>("fields");
const formatInput = $<HTMLInputElement>("format");
const preview = createPreview($("preview"), () => root.dataset.theme!);

const editor = createCodeEditor({
  parent: $("editor"),
  onChange() {
    stash();
    updateState();
    if (!form.contains(document.activeElement)) fillFields();
    scheduleRender();
  },
  onScroll: syncScroll,
  onSave: save,
  onCursor: () => updateFormatButtons(),
  onImage: askImageName,
});

const isDirty = () => current !== null && editor.text !== current.saved;

// ---- 記事一覧 ----

async function loadList() {
  posts = await api.list();
  posts.sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
  renderList();
}

function renderList() {
  const query = $<HTMLInputElement>("filter").value.trim().toLowerCase();
  const items = posts
    .filter(({ title, id }) => `${title} ${id}`.toLowerCase().includes(query))
    .map(post => {
      const button = document.createElement("button");
      button.type = "button";
      button.ariaCurrent = post.id === current?.id ? "true" : null;
      button.addEventListener("click", () => open(post.id));

      const title = document.createElement("strong");
      title.textContent = post.title || "（無題）";
      const meta = document.createElement("span");
      const status = post.id.split("/").some(part => part.startsWith("_"))
        ? "対象外"
        : post.published
          ? "公開"
          : "下書き";
      meta.className = post.published ? "published" : "";
      meta.textContent = [status, post.date?.slice(0, 10), post.id]
        .filter(Boolean)
        .join(" ・ ");
      button.append(title, meta);

      const item = document.createElement("li");
      item.append(button);
      return item;
    });
  $("posts").replaceChildren(...items);
}

// ---- 開く ----

async function open(id: string) {
  if (id === current?.id) return;
  // 未保存の内容は退避済みなので、戻ってくれば復元される
  const ticket = ++opening;
  const post = await attempt(() => api.read(id));
  if (!post || ticket !== opening) return;

  current = toCurrent(post);
  problems = [];
  const draft = readStash(id);
  if (draft && draft.source !== current.saved) {
    editor.open(draft.source);
    if (draft.revision !== current.revision) {
      current.external = post;
      current.revision = draft.revision;
    } else
      notify("restored", "保存していない編集内容を復元しました。", [
        [
          "破棄してファイルの内容に戻す",
          () => editor.replace(current!.saved, true),
        ],
      ]);
  } else {
    storage.set(`draft:${id}`, null);
    editor.open(current.saved);
  }
  history.replaceState(null, "", `?post=${encodeURIComponent(id)}`);
  preview.reset();
  fillFields();
  renderList();
  updateState();
  render();
}

function toCurrent({ id, source, revision }: Post): Current {
  const eol = source.includes("\r\n") ? "\r\n" : "\n";
  return { id, revision, eol, saved: source.replaceAll("\r\n", "\n") };
}

function stash() {
  if (!current) return;
  storage.set(
    `draft:${current.id}`,
    isDirty()
      ? JSON.stringify({ source: editor.text, revision: current.revision })
      : null
  );
}

function readStash(id: string): { source: string; revision: string } | null {
  try {
    const draft = JSON.parse(storage.get(`draft:${id}`) ?? "null");
    return typeof draft?.source === "string" ? draft : null;
  } catch {
    return null;
  }
}

// ---- 保存 ----

async function save() {
  if (!current || saving) return;
  if (current.external !== undefined) return updateState();
  if (!isDirty()) return;

  const target = current;
  const submitted = editor.text;
  saving = true;
  clearNotice("error");
  updateState();
  try {
    const saved = toCurrent(
      await api.save({
        id: target.id,
        revision: target.revision,
        source: submitted.replaceAll("\n", target.eol),
        format: formatInput.checked,
      })
    );
    if (current !== target) {
      // 保存中に別の記事へ移った。退避した内容が保存したものなら片付ける
      if (readStash(target.id)?.source === submitted)
        storage.set(`draft:${target.id}`, null);
    } else {
      const untouched = editor.text === submitted;
      Object.assign(target, saved);
      if (untouched) editor.replace(saved.saved);
      clearNotice("restored");
      stash();
      fillFields();
      if (saved.saved !== submitted) render();
    }
    loadList().catch(() => {});
  } catch (error) {
    if (error instanceof ApiError && error.status === 409)
      await checkExternal(true);
    else showError(error);
  } finally {
    saving = false;
    updateState();
  }
}

/** 外部エディタによる更新を検出する。未保存の編集がなければ取り込む */
async function checkExternal(force = false) {
  const target = current;
  if (!target || (saving && !force)) return;
  let post: Post | null;
  try {
    post = await api.read(target.id);
    clearNotice("offline");
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    if (error.status === 0) return notify("offline", error.message, []);
    if (error.status !== 404) return showError(error);
    post = null;
  }
  if (current !== target || (saving && !force)) return;

  if (post?.revision === target.revision) {
    if (target.external !== undefined) {
      delete target.external;
      updateState();
    }
    return;
  }
  if (post && !isDirty()) return adopt(post);
  if (
    target.external?.revision === post?.revision &&
    target.external !== undefined
  )
    return;
  target.external = post;
  updateState();
}

/** ファイルの内容に置き換える（⌘Z で置き換える前に戻せる） */
function adopt(post: Post) {
  current = toCurrent(post);
  editor.replace(current.saved);
  clearNotice("restored");
  stash();
  fillFields();
  updateState();
  render();
  loadList().catch(() => {});
}

// ---- プレビュー ----

let renderTimer = 0;
let rendering = false;
let renderAgain: { force: boolean } | null = null;

function scheduleRender() {
  clearTimeout(renderTimer);
  renderTimer = window.setTimeout(render, 250);
}

async function render(force = false) {
  clearTimeout(renderTimer);
  if (!current) return;
  if (rendering) {
    renderAgain = { force: force || !!renderAgain?.force };
    return;
  }
  rendering = true;
  const target = current.id;
  try {
    const result = await api.render(target, editor.text);
    if (current.id === target) {
      problems = result.problems;
      if (result.html !== undefined)
        preview.show(
          { key: result.key!, html: result.html, head: result.head! },
          force
        );
      clearNotice("render");
      updateState();
    }
  } catch (error) {
    notify("render", `プレビューできません: ${(error as Error).message}`, []);
  } finally {
    rendering = false;
    if (renderAgain) {
      const next = renderAgain;
      renderAgain = null;
      render(next.force);
    }
  }
}

let syncing = false;
function syncScroll() {
  if (syncing) return;
  syncing = true;
  requestAnimationFrame(() => {
    syncing = false;
    const { doc } = editor.view.state;
    const text = editor.text;
    const bodyStart = doc.lineAt(
      Math.min(frontmatterEnd(text), doc.length)
    ).number;
    const lines = text.split("\n");
    preview.sync(
      toAnchor(
        editor.topLine(),
        bodyStart,
        doc.lines,
        headingLines(lines, bodyStart)
      )
    );
  });
}

// ---- 記事設定 ----

const field = (name: string) =>
  form.elements.namedItem(name) as HTMLInputElement;

function fillFields() {
  const values = current && readFields(editor.text);
  for (const element of form.elements)
    (element as HTMLInputElement).disabled = !values;
  const title = values?.title || "（無題）";
  $("current-title").textContent = current ? title : "記事を選んでください";
  $("current-file").textContent = current?.id ?? "";
  document.title = current ? `${title} - 記事エディタ` : "記事エディタ";
  if (!values) return;
  field("title").value = values.title;
  field("description").value = values.description;
  field("tags").value = values.tags.join(", ");
  field("pubDatetime").value = toDatetimeInput(values.pubDatetime);
  field("published").checked = values.published;
}

form.addEventListener("submit", event => event.preventDefault());
form.addEventListener("change", event => {
  const name = (event.target as HTMLInputElement).name as keyof Fields;
  const input = field(name);
  const value = {
    title: () => input.value,
    description: () => input.value.replaceAll(/\s*\n\s*/g, " "),
    tags: () =>
      input.value
        .split(/[,、]/)
        .map(tag => tag.trim())
        .filter(Boolean),
    pubDatetime: () => input.value && fromDatetimeInput(input.value),
    published: () => input.checked,
  }[name]();
  if (value !== "" || name !== "pubDatetime") {
    const change = fieldChange(editor.text, name, value as never);
    if (change) editor.change(change);
  }
  fillFields();
});

// ---- 状態の表示 ----

type Action = [label: string, run: () => void];
const notices = new Map<string, { text: string; actions: Action[] }>();

function notify(id: string, text: string, actions: Action[]) {
  const before = notices.get(id);
  if (before?.text === text && before.actions.length === actions.length) return;
  notices.set(id, { text, actions });
  drawNotices();
}

function clearNotice(id: string) {
  if (notices.delete(id)) drawNotices();
}

function drawNotices() {
  $("notices").replaceChildren(
    ...[...notices].map(([id, { text, actions }]) => {
      const box = document.createElement("div");
      box.className = `notice ${id}`;
      const message = document.createElement("p");
      message.textContent = text;
      box.append(message);
      for (const [label, run] of actions) {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = label;
        button.addEventListener("click", () => {
          clearNotice(id);
          run();
        });
        box.append(button);
      }
      return box;
    })
  );
}

function showError(error: unknown) {
  notify("error", (error as Error).message, [["閉じる", () => {}]]);
}

async function attempt<T>(task: () => Promise<T>) {
  try {
    const result = await task();
    clearNotice("error");
    return result;
  } catch (error) {
    showError(error);
  }
}

function updateState() {
  const conflict = current?.external !== undefined;
  const dirty = isDirty();
  const label = !current
    ? ""
    : saving
      ? "保存中…"
      : conflict
        ? "競合"
        : dirty
          ? "未保存"
          : "保存済み";
  $("state").textContent = label;
  $("state").dataset.kind = conflict ? "conflict" : dirty ? "dirty" : "";
  $<HTMLButtonElement>("save").disabled = !dirty || saving || conflict;

  if (problems.length)
    notify(
      "problems",
      `記事情報に問題があるため保存できません。\n${problems.join("\n")}`,
      []
    );
  else clearNotice("problems");

  if (!conflict || !current) return clearNotice("conflict");
  const external = current.external;
  if (external)
    notify(
      "conflict",
      "このファイルはエディタの外で更新されました。どちらの内容を使うか選んでください。",
      [
        ["外部の内容を読み込む", () => adopt(external)],
        [
          "この編集内容で上書きする",
          () => {
            const { revision, saved } = toCurrent(external);
            Object.assign(current!, { revision, saved });
            delete current!.external;
            stash();
            save();
          },
        ],
      ]
    );
  else
    notify(
      "conflict",
      "このファイルは削除または移動されました。編集内容はこのブラウザに残っています。",
      [
        [
          "編集内容をコピーする",
          () => navigator.clipboard.writeText(editor.text),
        ],
      ]
    );
}

// ---- 操作 ----

$("save").addEventListener("click", save);
$("filter").addEventListener("input", renderList);

window.addEventListener("keydown", event => {
  if ((event.metaKey || event.ctrlKey) && event.key === "s") {
    event.preventDefault();
    if (event.target instanceof HTMLElement && form.contains(event.target))
      event.target.blur();
    save();
  }
});
window.addEventListener("beforeunload", event => {
  if (isDirty()) event.preventDefault();
});
window.addEventListener("focus", () => {
  checkExternal();
  loadList().catch(() => {});
});
setInterval(() => document.hidden || checkExternal(), 2000);

$("refresh").addEventListener("click", async () => {
  await attempt(() => api.refresh());
  render(true);
});

$("theme").addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  storage.set("theme", root.dataset.theme);
  preview.setTheme();
  render(true);
});

$("mobile").addEventListener("change", event => {
  $("preview").classList.toggle(
    "mobile",
    (event.target as HTMLInputElement).checked
  );
});

formatInput.checked = storage.get("format") !== "off";
formatInput.addEventListener("change", () =>
  storage.set("format", formatInput.checked ? null : "off")
);

const isMac = /Mac|iPhone|iPad/.test(navigator.userAgent);
const formatButtons: [HTMLButtonElement, (typeof formats)[number]][] = [];
for (const format of formats) {
  if (!format.button) continue;
  const button = document.createElement("button");
  const shortcut = shortcutLabel(format.key, isMac);
  button.type = "button";
  button.className = `format format-${format.id}`;
  button.textContent = format.label;
  button.title = `${format.label}（${shortcut}）`;
  button.setAttribute("aria-keyshortcuts", ariaShortcut(format.key, isMac));
  button.setAttribute("aria-pressed", "false");
  // ボタンを押してもエディタの選択範囲を保つ
  button.addEventListener("mousedown", event => event.preventDefault());
  button.addEventListener("click", () => current && editor.format(format.run));
  $("insert").append(button);
  formatButtons.push([button, format]);
}
const separator = document.createElement("span");
separator.className = "insert-divider";
separator.setAttribute("aria-hidden", "true");
$("insert").append(separator);

function updateFormatButtons() {
  const { state } = editor.view;
  for (const [button, format] of formatButtons)
    button.setAttribute("aria-pressed", String(format.active(state)));
}

for (const snippet of snippets) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = snippet.label;
  button.addEventListener("click", () => current && editor.insert(snippet));
  $("insert").append(button);
}

$("layout").addEventListener("change", event =>
  setLayout((event.target as HTMLInputElement).value)
);
function setLayout(layout: string) {
  const input = document.querySelector<HTMLInputElement>(
    `#layout [value="${layout}"]`
  );
  if (!input) return;
  input.checked = true;
  $("work").dataset.layout = layout;
  storage.set("layout", layout);
}
setLayout(storage.get("layout") ?? "both");

$("toggle-list").addEventListener("click", () => showList($("list").hidden));
function showList(shown: boolean) {
  $("list").hidden = !shown;
  $("toggle-list").ariaExpanded = String(shown);
  storage.set("list", shown ? null : "off");
}
showList(storage.get("list") !== "off");

const divider = $("divider");
function setSplit(percent: number) {
  const value = Math.min(80, Math.max(20, Math.round(percent)));
  $("work").style.setProperty("--split", `${value}%`);
  divider.ariaValueNow = String(value);
  storage.set("split", String(value));
}
setSplit(Number(storage.get("split")) || 50);
divider.addEventListener("pointerdown", event => {
  divider.setPointerCapture(event.pointerId);
  root.classList.add("resizing");
});
divider.addEventListener("pointermove", event => {
  if (!divider.hasPointerCapture(event.pointerId)) return;
  const box = $("work").getBoundingClientRect();
  setSplit(((event.clientX - box.left) / box.width) * 100);
});
divider.addEventListener("lostpointercapture", () =>
  root.classList.remove("resizing")
);
divider.addEventListener("keydown", event => {
  const step = { ArrowLeft: -5, ArrowRight: 5 }[event.key];
  if (step) setSplit(Number(divider.ariaValueNow) + step);
});

const dialog = $<HTMLDialogElement>("new-dialog");
const newForm = $<HTMLFormElement>("new-form");
// closedby="any" のないブラウザでも、外側のクリックで閉じられるようにする
if (!("closedBy" in HTMLDialogElement.prototype))
  dialog.addEventListener("click", event => {
    const box = dialog.getBoundingClientRect();
    const { clientX: x, clientY: y } = event;
    if (
      event.target === dialog &&
      (x < box.left || x > box.right || y < box.top || y > box.bottom)
    )
      dialog.close();
  });
$("new").addEventListener("click", () => {
  newForm.reset();
  $("new-error").textContent = "";
  dialog.showModal();
});
$("new-cancel").addEventListener("click", () => dialog.close());
newForm.addEventListener("submit", async event => {
  event.preventDefault();
  try {
    const name = (newForm.elements.namedItem("name") as HTMLInputElement).value;
    const post = await api.create(name);
    dialog.close();
    await loadList();
    await open(post.id);
    $<HTMLDetailsElement>("fields-panel").open = true;
    field("title").focus();
  } catch (error) {
    $("new-error").textContent = (error as Error).message;
  }
});

// ---- 画像の貼り付け ----

const imageDialog = $<HTMLDialogElement>("image-dialog");
const imageForm = $<HTMLFormElement>("image-form");
const imageName = imageForm.elements.namedItem("name") as HTMLInputElement;
const imageFormat = imageForm.elements.namedItem("format") as RadioNodeList;
const IMAGE_FORMATS = ["webp", "png", "jpg"];
// 最後に選んだ形式を次回も使う
const setImageFormat = (format: string | null) => {
  imageFormat.value = IMAGE_FORMATS.includes(format ?? "") ? format! : "webp";
  $("image-ext").textContent = `.${imageFormat.value}`;
};
setImageFormat(storage.get("image-format"));
imageForm.addEventListener("change", event => {
  if ((event.target as HTMLInputElement).name !== "format") return;
  setImageFormat(imageFormat.value);
  storage.set("image-format", imageFormat.value);
});
let pending: { image: File; at: number; post: string; preview: string } | null =
  null;

/** 既定の名前は撮った日時。Enter だけで確定でき、打てば好きな名前にできる */
function defaultImageName(now = new Date()) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
}

function askImageName(image: File, at: number) {
  if (!current || imageDialog.open) return;
  if (pending) URL.revokeObjectURL(pending.preview);
  pending = {
    image,
    at,
    post: current.id,
    preview: URL.createObjectURL(image),
  };
  $<HTMLImageElement>("image-preview").src = pending.preview;
  $("image-folder").textContent =
    `public/images/${current.id.replace(/\.md$/, "")}/`;
  $("image-error").textContent = "";
  imageName.value = defaultImageName();
  imageDialog.showModal();
  imageName.select();
}

imageDialog.addEventListener("close", () => {
  // close は後から届く。すぐ次を貼って開き直していたら、そちらを残す
  if (imageDialog.open) return;
  if (pending) URL.revokeObjectURL(pending.preview);
  pending = null;
  editor.view.focus();
});
$("image-cancel").addEventListener("click", () => imageDialog.close());
imageForm.addEventListener("submit", async event => {
  event.preventDefault();
  const target = pending;
  if (!target) return;
  const submit = imageForm.querySelector<HTMLButtonElement>("[type=submit]")!;
  submit.disabled = true;
  try {
    const { url } = await api.uploadImage(
      target.post,
      imageName.value.trim(),
      imageFormat.value,
      target.image
    );
    imageDialog.close();
    // 保存を待つ間に別の記事へ移っていたら、差し込まない
    if (current?.id === target.post) editor.insertImage(target.at, url);
  } catch (error) {
    $("image-error").textContent = (error as Error).message;
  } finally {
    submit.disabled = false;
  }
});

fillFields();
await attempt(loadList);
const initial = new URLSearchParams(location.search).get("post");
if (initial) await open(initial);
