import { ensureSyntaxTree, syntaxTree } from "@codemirror/language";
import {
  type ChangeSpec,
  EditorSelection,
  type EditorState,
  type StateCommand,
} from "@codemirror/state";
import { EditorView } from "@codemirror/view";

type Node = ReturnType<ReturnType<typeof syntaxTree>["resolveInner"]>;

/** 書式の判定は構文木で行う（`***a***` や `_a_` も正しく扱える） */
function treeOf(state: EditorState, force: boolean) {
  return (
    (force && ensureSyntaxTree(state, state.doc.length, 200)) ||
    syntaxTree(state)
  );
}

/** 選択範囲を含む `name` の要素。カーソルだけのときは要素の内側にあるものに限る */
function enclosing(
  state: EditorState,
  from: number,
  to: number,
  name: string,
  force = true
) {
  const tree = treeOf(state, force);
  for (const side of [1, -1] as const) {
    for (let node: Node | null = tree.resolveInner(from, side); node; ) {
      const inside =
        from === to
          ? node.from < from && node.to > from
          : node.from <= from && node.to >= to;
      if (node.name === name && inside) return node;
      node = node.parent;
    }
  }
  return null;
}

function children(node: Node, name: string) {
  const found: Node[] = [];
  for (let child = node.firstChild; child; child = child.nextSibling)
    if (child.name === name) found.push(child);
  return found;
}

function unwrap(marks: Node[]): ChangeSpec[] {
  const open = marks[0];
  const close = marks[marks.length - 1];
  return [
    { from: open.from, to: open.to },
    { from: close.from, to: close.to },
  ];
}

/** 選択範囲を行ごとに分け、前後の空白を除いた範囲（空の行は含めない） */
function lineSegments(state: EditorState, from: number, to: number) {
  const segments: { from: number; to: number }[] = [];
  for (let pos = from; pos <= to; ) {
    const line = state.doc.lineAt(pos);
    const start = Math.max(from, line.from);
    const end = Math.min(to, line.to);
    const text = state.sliceDoc(start, end);
    if (text.trim())
      segments.push({
        from: start + text.length - text.trimStart().length,
        to: end - (text.length - text.trimEnd().length),
      });
    pos = line.to + 1;
  }
  return segments;
}

function apply(
  state: EditorState,
  dispatch: Parameters<StateCommand>[0]["dispatch"],
  spec: ReturnType<EditorState["changeByRange"]>
) {
  dispatch(
    state.update(spec, { scrollIntoView: true, userEvent: "input.format" })
  );
  return true;
}

/** `**` などで囲む。すでに囲まれていれば外す */
function toggleInline(marker: string, node: string, mark: string) {
  const size = marker.length;
  const command: StateCommand = ({ state, dispatch }) =>
    apply(
      state,
      dispatch,
      state.changeByRange(range => {
        const { from, to } = range;
        // 中身のない `****` は消す
        if (
          range.empty &&
          state.sliceDoc(from - size, from + size) === marker + marker
        )
          return {
            changes: { from: from - size, to: from + size },
            range: EditorSelection.cursor(from - size),
          };

        if (range.empty) {
          const found = enclosing(state, from, to, node);
          const marks = found ? children(found, mark) : [];
          if (marks.length < 2)
            return {
              changes: { from, insert: marker + marker },
              range: EditorSelection.cursor(from + size),
            };
          const set = state.changes(unwrap(marks));
          return {
            changes: set,
            range: EditorSelection.cursor(set.mapPos(from)),
          };
        }

        // 行ごとに扱う。前後の空白は記号の外に出す（`** a**` は太字にならない）
        const segments = lineSegments(state, from, to);
        const found = segments.map(seg => {
          const hit = enclosing(state, seg.from, seg.to, node);
          const marks = hit ? children(hit, mark) : [];
          return marks.length >= 2 ? marks : null;
        });
        const multi = segments.length > 1;
        const changes: ChangeSpec[] = [];
        if (found.every(Boolean)) {
          const seen = new Set<number>();
          for (const marks of found as Node[][]) {
            if (seen.has(marks[0].from)) continue;
            seen.add(marks[0].from);
            changes.push(...unwrap(marks));
          }
        } else {
          segments.forEach((seg, i) => {
            if (found[i]) return;
            changes.push(
              { from: seg.from, insert: marker },
              { from: seg.to, insert: marker }
            );
          });
        }
        const set = state.changes(changes);
        // 1行なら中身を選んだまま（続けて別の書式を重ねられる）、複数行なら記号ごと選ぶ
        const inner = !multi && !found[0];
        return {
          changes: set,
          range: EditorSelection.range(
            set.mapPos(from, inner ? 1 : -1),
            set.mapPos(to, inner ? -1 : 1)
          ),
        };
      })
    );
  return command;
}

const URL_ONLY = /^https?:\/\/\S+$/;

/** `[選択](|)`。URL を選んでいれば `[|](URL)`。リンクの中なら文字だけに戻す */
export const toggleLink: StateCommand = ({ state, dispatch }) =>
  apply(
    state,
    dispatch,
    state.changeByRange(range => {
      const found = enclosing(state, range.from, range.to, "Link");
      const marks = found ? children(found, "LinkMark") : [];
      if (
        found &&
        marks.length >= 2 &&
        state.sliceDoc(marks[0].from, marks[0].to) === "["
      ) {
        const text = state.sliceDoc(marks[0].to, marks[1].from);
        return {
          changes: { from: found.from, to: found.to, insert: text },
          range: EditorSelection.range(found.from, found.from + text.length),
        };
      }
      const selected = state.sliceDoc(range.from, range.to);
      if (URL_ONLY.test(selected))
        return {
          changes: {
            from: range.from,
            to: range.to,
            insert: `[](${selected})`,
          },
          range: EditorSelection.cursor(range.from + 1),
        };
      const insert = `[${selected}]()`;
      return {
        changes: { from: range.from, to: range.to, insert },
        range: EditorSelection.cursor(
          range.from + (selected ? insert.length - 1 : 1)
        ),
      };
    })
  );

export type LineKind =
  | "h2"
  | "h3"
  | "h4"
  | "quote"
  | "bullet"
  | "ordered"
  | "paragraph";

interface ParsedLine {
  kind: LineKind | "h1" | "h5" | "h6" | null;
  indent: string;
  /** 記号を除いた本文の開始位置（行頭からの文字数） */
  body: number;
}

export function parseLine(text: string): ParsedLine {
  const heading = /^(#{1,6})[ \t]+/.exec(text);
  if (heading)
    return {
      kind: `h${heading[1].length}` as ParsedLine["kind"],
      indent: "",
      body: heading[0].length,
    };
  const quote = /^>[ \t]?/.exec(text);
  if (quote) return { kind: "quote", indent: "", body: quote[0].length };
  const bullet = /^([ \t]*)[-*+][ \t]+/.exec(text);
  if (bullet)
    return { kind: "bullet", indent: bullet[1], body: bullet[0].length };
  const ordered = /^([ \t]*)\d+[.)][ \t]+/.exec(text);
  if (ordered)
    return { kind: "ordered", indent: ordered[1], body: ordered[0].length };
  const indent = /^[ \t]*/.exec(text)![0];
  return { kind: null, indent, body: indent.length };
}

function selectedLines(state: EditorState) {
  const numbers = new Set<number>();
  for (const range of state.selection.ranges) {
    const first = state.doc.lineAt(range.from).number;
    let last = state.doc.lineAt(range.to).number;
    // 次の行の先頭までの選択は、その行を含めない
    if (last > first && state.doc.line(last).from === range.to) last--;
    for (let n = first; n <= last; n++) numbers.add(n);
  }
  return [...numbers].sort((a, b) => a - b).map(n => state.doc.line(n));
}

/** 見出し・引用・箇条書きを切り替える。選んだ行がすべて同じ種類なら外す */
function toggleLine(kind: LineKind): StateCommand {
  return ({ state, dispatch }) => {
    const lines = selectedLines(state).map(line => ({
      line,
      parsed: parseLine(line.text),
    }));
    const filled = lines.filter(({ line }) => line.text.trim());
    const remove =
      kind === "paragraph" ||
      (filled.length > 0 && filled.every(({ parsed }) => parsed.kind === kind));

    let number = 1;
    const changes: ChangeSpec[] = [];
    for (const { line, parsed } of lines) {
      if (!line.text.trim()) continue;
      const keepIndent =
        kind === "bullet" || kind === "ordered" || remove ? parsed.indent : "";
      const prefix = remove
        ? ""
        : kind === "quote"
          ? "> "
          : kind === "bullet"
            ? "- "
            : kind === "ordered"
              ? `${number++}. `
              : `${"#".repeat(Number(kind.slice(1)))} `;
      const insert = keepIndent + prefix;
      if (line.text.slice(0, parsed.body) !== insert)
        changes.push({ from: line.from, to: line.from + parsed.body, insert });
    }
    if (!changes.length) return true;
    const set = state.changes(changes);
    dispatch(
      state.update({
        changes: set,
        selection: EditorSelection.create(
          state.selection.ranges.map(range =>
            range.empty
              ? range.map(set, 1)
              : EditorSelection.range(
                  set.mapPos(range.anchor, range.anchor <= range.head ? -1 : 1),
                  set.mapPos(range.head, range.anchor <= range.head ? 1 : -1)
                )
          ),
          state.selection.mainIndex
        ),
        scrollIntoView: true,
        userEvent: "input.format",
      })
    );
    return true;
  };
}

export interface Format {
  id: string;
  label: string;
  /** CodeMirror のキー表記 */
  key: string;
  run: StateCommand;
  /** カーソル位置にこの書式がかかっているか */
  active(state: EditorState): boolean;
  /** 書式ボタンを出すか（ショートカットだけのものは false） */
  button: boolean;
}

function inlineFormat(
  id: string,
  label: string,
  key: string,
  marker: string,
  node: string,
  mark: string
): Format {
  return {
    id,
    label,
    key,
    run: toggleInline(marker, node, mark),
    active: state => {
      const { from, to } = state.selection.main;
      return Boolean(enclosing(state, from, to, node, false));
    },
    button: true,
  };
}

function lineFormat(
  id: LineKind,
  label: string,
  key: string,
  button = true
): Format {
  return {
    id,
    label,
    key,
    run: toggleLine(id),
    active: state =>
      parseLine(state.doc.lineAt(state.selection.main.head).text).kind === id,
    button,
  };
}

export const formats: Format[] = [
  inlineFormat("bold", "太字", "Mod-b", "**", "StrongEmphasis", "EmphasisMark"),
  inlineFormat("italic", "斜体", "Mod-i", "*", "Emphasis", "EmphasisMark"),
  inlineFormat(
    "strike",
    "取り消し線",
    "Mod-Shift-x",
    "~~",
    "Strikethrough",
    "StrikethroughMark"
  ),
  inlineFormat("code", "コード", "Mod-e", "`", "InlineCode", "CodeMark"),
  {
    id: "link",
    label: "リンク",
    key: "Mod-k",
    run: toggleLink,
    active: state => {
      const { from, to } = state.selection.main;
      return Boolean(enclosing(state, from, to, "Link", false));
    },
    button: true,
  },
  lineFormat("h2", "見出し2", "Mod-Alt-2"),
  lineFormat("h3", "見出し3", "Mod-Alt-3"),
  lineFormat("h4", "見出し4", "Mod-Alt-4", false),
  lineFormat("paragraph", "本文に戻す", "Mod-Alt-0", false),
  lineFormat("quote", "引用", "Mod-Shift-."),
  lineFormat("bullet", "箇条書き", "Mod-Shift-8"),
  lineFormat("ordered", "番号付き", "Mod-Shift-7"),
];

export const formatKeymap = formats.map(({ key, run }) => ({
  key,
  run,
  preventDefault: true,
}));

const SURROUND = /^(?:\*{1,2}|`|~{1,2})$/;

/** 文字を選んだまま `*` `` ` `` `~` を打つと、選択を囲む（`*` 2回で太字） */
export const surroundSelection = EditorView.inputHandler.of(
  (view, _from, _to, text) => {
    const { state } = view;
    if (!SURROUND.test(text) || state.selection.ranges.some(r => r.empty))
      return false;
    view.dispatch(
      state.update(
        state.changeByRange(range => ({
          changes: [
            { from: range.from, insert: text },
            { from: range.to, insert: text },
          ],
          range: EditorSelection.range(
            range.from + text.length,
            range.to + text.length
          ),
        })),
        { userEvent: "input.type" }
      )
    );
    return true;
  }
);

const MAC_SYMBOLS: Record<string, string> = {
  Ctrl: "⌃",
  Alt: "⌥",
  Shift: "⇧",
  Mod: "⌘",
};

/** `Mod-Shift-x` → mac: `⇧⌘X` / その他: `Ctrl+Shift+X` */
export function shortcutLabel(key: string, mac: boolean) {
  const parts = key.split("-");
  const last = parts.pop()!.toUpperCase();
  if (mac) {
    const order = ["Ctrl", "Alt", "Shift", "Mod"];
    return (
      order
        .filter(name => parts.includes(name))
        .map(name => MAC_SYMBOLS[name])
        .join("") + last
    );
  }
  return [...parts.map(p => (p === "Mod" ? "Ctrl" : p)), last].join("+");
}

/** aria-keyshortcuts の表記 */
export function ariaShortcut(key: string, mac: boolean) {
  const parts = key.split("-");
  const last = parts.pop()!;
  const names = parts.map(p =>
    p === "Mod" ? (mac ? "Meta" : "Control") : p === "Ctrl" ? "Control" : p
  );
  return [...names, last.length === 1 ? last.toUpperCase() : last].join("+");
}
