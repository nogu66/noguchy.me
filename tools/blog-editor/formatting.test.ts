import { markdown, markdownLanguage } from "@codemirror/lang-markdown";
import {
  EditorSelection,
  EditorState,
  type Transaction,
} from "@codemirror/state";
import { describe, expect, it } from "vitest";
import { formats, shortcutLabel } from "./formatting";

/** `«` `»` が選択範囲、`|` がカーソル */
function create(source: string) {
  const ranges = [];
  let doc = "";
  let anchor = -1;
  for (const char of source) {
    if (char === "«") anchor = doc.length;
    else if (char === "»")
      ranges.push(EditorSelection.range(anchor, doc.length));
    else if (char === "|") ranges.push(EditorSelection.cursor(doc.length));
    else doc += char;
  }
  return EditorState.create({
    doc,
    selection: EditorSelection.create(ranges),
    extensions: [
      markdown({ base: markdownLanguage }),
      EditorState.allowMultipleSelections.of(true),
    ],
  });
}

function show(state: EditorState) {
  let text = state.doc.toString();
  const ranges = [...state.selection.ranges].sort((a, b) => b.from - a.from);
  for (const range of ranges)
    text = range.empty
      ? text.slice(0, range.from) + "|" + text.slice(range.from)
      : text.slice(0, range.from) +
        "«" +
        text.slice(range.from, range.to) +
        "»" +
        text.slice(range.to);
  return text;
}

function run(id: string, source: string) {
  let state = create(source);
  const format = formats.find(f => f.id === id)!;
  format.run({
    state,
    dispatch: (tr: Transaction) => (state = tr.state),
  });
  return show(state);
}

describe("文字の書式", () => {
  it("選んだ文字を太字にし、もう一度で戻す", () => {
    expect(run("bold", "これは«大事»です")).toBe("これは**«大事»**です");
    expect(run("bold", "これは**«大事»**です")).toBe("これは«大事»です");
    expect(run("bold", "これは«**大事**»です")).toBe("これは«大事»です");
    expect(run("bold", "これは**大|事**です")).toBe("これは大|事です");
  });

  it("カーソルだけなら記号を置き、空の記号は消す", () => {
    expect(run("bold", "a |b")).toBe("a **|**b");
    expect(run("bold", "a **|**b")).toBe("a |b");
  });

  it("前後の空白は記号の外に出す", () => {
    expect(run("bold", "a« b »c")).toBe("a« **b** »c");
  });

  it("複数行は行ごとに囲む", () => {
    expect(run("italic", "«one\n\ntwo»")).toBe("«*one*\n\n*two*»");
    expect(run("italic", "«*one*\n\n*two*»")).toBe("«one\n\ntwo»");
    expect(run("bold", "«**a\nb**»")).toBe("«a\nb»");
  });

  it("太字と斜体を区別する", () => {
    expect(run("italic", "**«x»**")).toBe("***«x»***");
    expect(run("italic", "***«x»***")).toBe("**«x»**");
    expect(run("bold", "***«x»***")).toBe("*«x»*");
    expect(run("bold", "_a|b_")).toBe("_a**|**b_");
  });

  it("取り消し線とコード", () => {
    expect(run("strike", "«消す»")).toBe("~~«消す»~~");
    expect(run("strike", "~~消|す~~")).toBe("消|す");
    expect(run("code", "«npm»")).toBe("`«npm»`");
    expect(run("code", "`np|m`")).toBe("np|m");
  });

  it("複数のカーソルにそれぞれ効く", () => {
    expect(run("bold", "«a» «b»")).toBe("**«a»** **«b»**");
  });
});

describe("リンク", () => {
  it("選んだ文字をリンクにし、URL の位置にカーソルを置く", () => {
    expect(run("link", "«noguchy»")).toBe("[noguchy](|)");
    expect(run("link", "|")).toBe("[|]()");
  });

  it("URL を選んでいれば文字の位置にカーソルを置く", () => {
    expect(run("link", "«https://noguchy.me»")).toBe("[|](https://noguchy.me)");
  });

  it("リンクの中なら文字だけに戻す", () => {
    expect(run("link", "[nogu|chy](https://noguchy.me)")).toBe("«noguchy»");
  });
});

describe("行の書式", () => {
  it("見出しを付け替え、同じレベルなら外す", () => {
    expect(run("h2", "タイ|トル")).toBe("## タイ|トル");
    expect(run("h3", "## タイ|トル")).toBe("### タイ|トル");
    expect(run("h3", "### タイ|トル")).toBe("タイ|トル");
    expect(run("paragraph", "## タイ|トル")).toBe("タイ|トル");
  });

  it("選んだ行を箇条書き・番号付きにする（空行は飛ばす）", () => {
    expect(run("bullet", "«a\nb\n\nc»")).toBe("«- a\n- b\n\n- c»");
    expect(run("ordered", "«- a\n- b»")).toBe("«1. a\n2. b»");
    expect(run("bullet", "«- a\n- b»")).toBe("«a\nb»");
  });

  it("入れ子の箇条書きは字下げを保つ", () => {
    expect(run("ordered", "- a\n  - «b»")).toBe("- a\n  1. «b»");
  });

  it("行頭のカーソルは記号の後ろへ動く", () => {
    expect(run("quote", "|引用")).toBe("> |引用");
    expect(run("quote", "> |引用")).toBe("|引用");
  });

  it("次の行の先頭までの選択は、その行を含めない", () => {
    expect(run("bullet", "«a\n»b")).toBe("«- a\n»b");
  });
});

describe("ショートカットの表記", () => {
  it("mac とそれ以外", () => {
    expect(shortcutLabel("Mod-Shift-x", true)).toBe("⇧⌘X");
    expect(shortcutLabel("Mod-Alt-2", true)).toBe("⌥⌘2");
    expect(shortcutLabel("Mod-b", false)).toBe("Ctrl+B");
    expect(shortcutLabel("Mod-Shift-.", false)).toBe("Ctrl+Shift+.");
  });
});
