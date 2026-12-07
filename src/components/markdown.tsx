import { parseMarkdown, splitInline, type Inline } from "@/lib/markdown";

function InlineText({ text }: { text: string }) {
  const nodes: Inline[] = splitInline(text);
  return (
    <>
      {nodes.map((node, index) =>
        node.type === "strong" ? <strong key={index}>{node.text}</strong> : <span key={index}>{node.text}</span>
      )}
    </>
  );
}

export function Markdown({ content }: { content: string }) {
  const blocks = parseMarkdown(content);

  return (
    <div className="space-y-4 text-base leading-relaxed text-charcoal/95">
      {blocks.map((block, index) => {
        if (block.type === "h2") {
          return (
            <h2 key={index} className="pt-4 font-serif text-2xl font-semibold text-charcoal md:text-3xl">
              {block.text}
            </h2>
          );
        }
        if (block.type === "h3") {
          return (
            <h3 key={index} className="pt-2 font-serif text-xl font-semibold text-charcoal">
              {block.text}
            </h3>
          );
        }
        if (block.type === "ul") {
          return (
            <ul key={index} className="list-disc space-y-2 pl-6">
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  {item.checked === undefined ? null : (
                    <span className="mr-2" aria-hidden>
                      {item.checked ? "☑" : "☐"}
                    </span>
                  )}
                  <InlineText text={item.text} />
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === "ol") {
          return (
            <ol key={index} className="list-decimal space-y-2 pl-6">
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  <InlineText text={item} />
                </li>
              ))}
            </ol>
          );
        }
        return (
          <p key={index}>
            <InlineText text={block.text} />
          </p>
        );
      })}
    </div>
  );
}
