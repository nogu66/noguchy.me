import {
  defaultKeymap,
  history,
  historyKeymap,
  indentWithTab,
} from "@codemirror/commands";
import {
  markdown,
  markdownKeymap,
  markdownLanguage,
  pasteURLAsLink,
} from "@codemirror/lang-markdown";
import { yamlFrontmatter } from "@codemirror/lang-yaml";
import {
  codeFolding,
  foldEffect,
  foldGutter,
  foldKeymap,
  HighlightStyle,
  syntaxHighlighting,
} from "@codemirror/language";
import {
  highlightSelectionMatches,
  search,
  searchKeymap,
} from "@codemirror/search";
import { EditorState, type StateCommand, Transaction } from "@codemirror/state";
import {
  drawSelection,
  EditorView,
  highlightActiveLine,
  highlightActiveLineGutter,
  keymap,
  lineNumbers,
} from "@codemirror/view";
import { tags } from "@lezer/highlight";
import { formatKeymap, surroundSelection } from "./formatting";
import { frontmatterEnd, type TextChange } from "./frontmatter";
import type { Snippet } from "./snippets";

const highlight = HighlightStyle.define([
  { tag: tags.heading, fontWeight: "700", color: "var(--ink)" },
  { tag: tags.strong, fontWeight: "700" },
  { tag: tags.emphasis, fontStyle: "italic" },
  { tag: tags.strikethrough, textDecoration: "line-through" },
  { tag: [tags.link, tags.url], color: "var(--cobalt)" },
  { tag: tags.monospace, color: "var(--code)" },
  {
    tag: [tags.processingInstruction, tags.meta, tags.contentSeparator],
    color: "var(--ink-subtle)",
  },
  {
    tag: [tags.propertyName, tags.definition(tags.propertyName)],
    color: "var(--cobalt)",
  },
  { tag: tags.string, color: "var(--code)" },
  { tag: tags.comment, color: "var(--ink-subtle)" },
]);

interface Options {
  parent: HTMLElement;
  onChange(): void;
  onScroll(): void;
  onSave(): void;
  /** カーソルや本文が変わったとき（書式ボタンの状態の更新用） */
  onCursor(): void;
  /** 画像が貼り付け・ドロップされたとき。at は差し込む位置 */
  onImage(image: File, at: number): void;
}

function imageOf(data: DataTransfer | null) {
  return [...(data?.files ?? [])].find(file => file.type.startsWith("image/"));
}

export function createCodeEditor({
  parent,
  onChange,
  onScroll,
  onSave,
  onCursor,
  onImage,
}: Options) {
  let silent = false;

  const extensions = [
    lineNumbers(),
    foldGutter(),
    codeFolding({ placeholderText: "… 記事情報" }),
    history(),
    drawSelection(),
    highlightActiveLine(),
    highlightActiveLineGutter(),
    highlightSelectionMatches(),
    search({ top: true }),
    EditorView.lineWrapping,
    EditorState.tabSize.of(2),
    EditorState.phrases.of({
      Find: "検索",
      Replace: "置換",
      next: "次へ",
      previous: "前へ",
      all: "すべて",
      "match case": "大小を区別",
      regexp: "正規表現",
      "by word": "単語単位",
      replace: "置換",
      "replace all": "すべて置換",
      close: "閉じる",
    }),
    yamlFrontmatter({ content: markdown({ base: markdownLanguage }) }),
    EditorView.domEventHandlers({
      paste(event, view) {
        const image = imageOf(event.clipboardData);
        if (!image) return false;
        event.preventDefault();
        onImage(image, view.state.selection.main.head);
        return true;
      },
      drop(event, view) {
        const image = imageOf(event.dataTransfer);
        if (!image) return false;
        event.preventDefault();
        const at = view.posAtCoords({ x: event.clientX, y: event.clientY });
        onImage(image, at ?? view.state.selection.main.head);
        return true;
      },
    }),
    pasteURLAsLink,
    surroundSelection,
    syntaxHighlighting(highlight),
    keymap.of([
      { key: "Mod-s", preventDefault: true, run: () => (onSave(), true) },
      ...formatKeymap,
      ...markdownKeymap,
      ...defaultKeymap,
      ...historyKeymap,
      ...searchKeymap,
      ...foldKeymap,
      indentWithTab,
    ]),
    EditorView.contentAttributes.of({
      "aria-label": "記事の Markdown",
      spellcheck: "false",
    }),
    EditorView.updateListener.of(update => {
      if (update.docChanged && !silent) onChange();
      if (update.docChanged || update.selectionSet) onCursor();
    }),
  ];

  const view = new EditorView({
    parent,
    state: EditorState.create({ extensions }),
  });
  view.scrollDOM.addEventListener("scroll", onScroll, { passive: true });

  return {
    view,
    get text() {
      return view.state.doc.toString();
    },
    /** 別の記事を開く（取り消し履歴も新しくする） */
    open(text: string) {
      view.setState(EditorState.create({ doc: text, extensions }));
      const end = frontmatterEnd(view.state.doc.toString());
      if (end) {
        const from = view.state.doc.line(1).to;
        const to = view.state.doc.lineAt(Math.max(0, end - 1)).to;
        view.dispatch({
          effects: foldEffect.of({ from, to }),
          selection: { anchor: Math.min(end, view.state.doc.length) },
        });
      }
      view.scrollDOM.scrollTop = 0;
      view.focus();
    },
    /** 変わった範囲だけを置き換える。カーソルと取り消し履歴は保たれる */
    replace(text: string, notify = false) {
      const before = view.state.doc.toString();
      if (before === text) return;
      let from = 0;
      const limit = Math.min(before.length, text.length);
      while (from < limit && before[from] === text[from]) from++;
      let tail = 0;
      while (
        tail < limit - from &&
        before[before.length - 1 - tail] === text[text.length - 1 - tail]
      )
        tail++;
      silent = !notify;
      view.dispatch({
        changes: {
          from,
          to: before.length - tail,
          insert: text.slice(from, text.length - tail),
        },
        annotations: Transaction.addToHistory.of(true),
      });
      silent = false;
    },
    format(run: StateCommand) {
      run(view);
      view.focus();
    },
    change(change: TextChange) {
      view.dispatch({ changes: change });
    },
    insert({ text, block }: Snippet) {
      const { state } = view;
      const { from, to } = state.selection.main;
      const selected = state.sliceDoc(from, to);
      const line = state.doc.lineAt(from);
      const lead =
        block && state.sliceDoc(line.from, from).trim() ? "\n\n" : "";
      const tail = block && to < state.doc.lineAt(to).to ? "\n\n" : "";
      const at = text.indexOf("|");
      // 表の記法には `|` が含まれるため、末尾にカーソルを置く
      const isTable = text.startsWith("| ");
      const head = isTable ? text : text.slice(0, at) + selected;
      const rest = isTable ? "" : text.slice(at + 1);
      view.dispatch({
        changes: { from, to, insert: lead + head + rest + tail },
        selection: { anchor: from + lead.length + head.length },
        scrollIntoView: true,
        userEvent: "input",
      });
      view.focus();
    },
    /** 画像の記法を段落として差し込み、代替テキストの位置にカーソルを置く */
    insertImage(at: number, url: string) {
      const { state } = view;
      const from = Math.min(at, state.doc.length);
      const line = state.doc.lineAt(from);
      // 前後の段落とつながらないよう、空行で挟む
      const filled = (n: number) =>
        n >= 1 && n <= state.doc.lines && !!state.doc.line(n).text.trim();
      const lead = state.sliceDoc(line.from, from).trim()
        ? "\n\n"
        : filled(line.number - 1)
          ? "\n"
          : "";
      const tail = state.sliceDoc(from, line.to).trim()
        ? "\n\n"
        : filled(line.number + 1)
          ? "\n"
          : "";
      view.dispatch({
        changes: { from, insert: `${lead}![](${url})${tail}` },
        selection: { anchor: from + lead.length + 2 },
        scrollIntoView: true,
        userEvent: "input.paste",
      });
      view.focus();
    },
    /** 画面の一番上に見えている行（小数） */
    topLine() {
      const top = view.scrollDOM.scrollTop;
      const block = view.lineBlockAtHeight(top);
      const line = view.state.doc.lineAt(block.from).number;
      const inside = block.height ? (top - block.top) / block.height : 0;
      const span = view.state.doc.lineAt(block.to).number - line + 1;
      return line + Math.min(Math.max(inside, 0), 1) * span;
    },
  };
}
