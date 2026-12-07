export type Inline =
  | { type: "text"; text: string }
  | { type: "strong"; text: string };

export type ListItem = { text: string; checked?: boolean };

export type Block =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: ListItem[] }
  | { type: "ol"; items: string[] };

function isBlockStart(line: string): boolean {
  return (
    line.startsWith("### ") ||
    line.startsWith("## ") ||
    line.startsWith("# ") ||
    /^[-*] /.test(line) ||
    /^\d+\.\s/.test(line)
  );
}

/** Inline `**grassetto**`. Il testo degli articoli non usa altro markup inline. */
export function splitInline(text: string): Inline[] {
  const nodes: Inline[] = [];
  const re = /\*\*(.+?)\*\*/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text))) {
    if (match.index > last) nodes.push({ type: "text", text: text.slice(last, match.index) });
    nodes.push({ type: "strong", text: match[1] });
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push({ type: "text", text: text.slice(last) });
  if (nodes.length === 0) nodes.push({ type: "text", text: "" });
  return nodes;
}

export function parseMarkdown(content: string): Block[] {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (line.trim() === "") {
      i += 1;
      continue;
    }

    if (line.startsWith("### ")) {
      blocks.push({ type: "h3", text: line.slice(4).trim() });
      i += 1;
      continue;
    }
    if (line.startsWith("## ")) {
      blocks.push({ type: "h2", text: line.slice(3).trim() });
      i += 1;
      continue;
    }
    if (line.startsWith("# ")) {
      blocks.push({ type: "h2", text: line.slice(2).trim() });
      i += 1;
      continue;
    }

    if (/^[-*] /.test(line)) {
      const items: ListItem[] = [];
      while (i < lines.length && /^[-*] /.test(lines[i])) {
        const raw = lines[i];
        const box = raw.match(/^- \[([ xX])\]\s+(.*)$/);
        if (box) items.push({ text: box[2], checked: box[1].toLowerCase() === "x" });
        else items.push({ text: raw.replace(/^[-*] /, "") });
        i += 1;
      }
      blocks.push({ type: "ul", items });
      continue;
    }

    if (/^\d+\.\s/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s/, ""));
        i += 1;
      }
      blocks.push({ type: "ol", items });
      continue;
    }

    const para = [line.trim()];
    i += 1;
    while (i < lines.length && lines[i].trim() !== "" && !isBlockStart(lines[i])) {
      para.push(lines[i].trim());
      i += 1;
    }
    blocks.push({ type: "p", text: para.join(" ") });
  }

  return blocks;
}
