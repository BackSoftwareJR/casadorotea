import { blogPosts } from "../src/data/blog.ts";
import { parseMarkdown, splitInline } from "../src/lib/markdown.ts";

let failed = 0;

function assert(condition: boolean, message: string) {
  if (!condition) {
    failed += 1;
    console.error(message);
  }
}

const sample = parseMarkdown("## A\n\n### B\n\nTesto **grassetto**.\n\n- uno\n- [ ] due\n\n1. tre\n");
assert(sample[0]?.type === "h2" && sample[0].text === "A", "h2");
assert(sample[1]?.type === "h3" && sample[1].text === "B", "h3");
assert(sample[2]?.type === "p", "paragraph");
assert(sample[3]?.type === "ul" && sample[3].items[1]?.checked === false, "checkbox");
assert(sample[4]?.type === "ol" && sample[4].items[0] === "tre", "ordered");

for (const post of blogPosts) {
  const blocks = parseMarkdown(post.content);
  for (const block of blocks) {
    const texts =
      block.type === "ul" ? block.items.map((item) => item.text) : block.type === "ol" ? block.items : [block.text];
    for (const text of texts) {
      assert(!text.includes("###"), `${post.slug} still has ### in "${text.slice(0, 40)}"`);
      assert(!text.startsWith("##"), `${post.slug} still has ##`);
      const inlines = splitInline(text);
      const rebuilt = inlines.map((node) => (node.type === "strong" ? node.text : node.text)).join("");
      assert(!rebuilt.includes("**"), `${post.slug} unmatched ** in "${text.slice(0, 80)}"`);
    }
  }
}

if (failed > 0) {
  console.error(`Markdown check failed: ${failed}`);
  process.exit(1);
}
console.log(`Markdown ok, ${blogPosts.length} articles`);
