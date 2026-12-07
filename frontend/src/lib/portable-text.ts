import type { PortableTextBlock } from "@portabletext/react";

export type SpanInput = string | { text: string; strong?: boolean; href?: string };

export function textBlock(
  key: string,
  style: "normal" | "h2" | "h3",
  spans: readonly SpanInput[],
): PortableTextBlock {
  const markDefs: { _key: string; _type: "link"; href: string }[] = [];
  const children = spans.map((span, index) => {
    if (typeof span === "string") {
      return { _type: "span", _key: `${key}-s${index}`, text: span, marks: [] };
    }
    const marks: string[] = [];
    if (span.strong) {
      marks.push("strong");
    }
    if (span.href) {
      const linkKey = `${key}-l${index}`;
      markDefs.push({ _key: linkKey, _type: "link", href: span.href });
      marks.push(linkKey);
    }
    return { _type: "span", _key: `${key}-s${index}`, text: span.text, marks };
  });
  return { _type: "block", _key: key, style, markDefs, children };
}

export function bulletBlock(key: string, spans: readonly SpanInput[]): PortableTextBlock {
  return { ...textBlock(key, "normal", spans), listItem: "bullet", level: 1 };
}
