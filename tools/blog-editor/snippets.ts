/** `|` は選択範囲（なければカーソル）の位置。行の途中なら改行してから挿入する */
export interface Snippet {
  label: string;
  text: string;
  block: boolean;
}

export const snippets: Snippet[] = [
  { label: "コードブロック", text: "```ts:ファイル名.ts\n|\n```", block: true },
  { label: "diff", text: "```diff ts\n+ |\n- \n```", block: true },
  { label: "メッセージ", text: ":::message\n|\n:::", block: true },
  { label: "警告", text: ":::message alert\n|\n:::", block: true },
  { label: "折りたたみ", text: ":::details タイトル\n|\n:::", block: true },
  { label: "画像", text: "![|](/images/ =600x)", block: false },
  { label: "カード", text: "@[card](|)", block: true },
  { label: "YouTube", text: "@[youtube](|)", block: true },
  { label: "X", text: "@[tweet](|)", block: true },
  { label: "数式", text: "$$\n|\n$$", block: true },
  {
    label: "mermaid",
    text: "```mermaid\ngraph TD\n  A[|] --> B\n```",
    block: true,
  },
  { label: "表", text: "| 項目 | 内容 |\n| --- | --- |\n| ", block: true },
];
