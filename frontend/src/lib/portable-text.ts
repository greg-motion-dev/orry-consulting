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

interface TextBlockRow {
  _type: "block";
  _key: string;
  style?: string;
  listItem?: string;
  level?: number;
  markDefs?: { _key: string; _type: "link"; href: string }[];
  children?: { _key: string; _type: "span"; text?: string; marks?: string[] }[];
}

export function toTextBlock(row: TextBlockRow): PortableTextBlock {
  return {
    _type: "block",
    _key: row._key,
    style: row.style ?? "normal",
    ...(row.listItem ? { listItem: row.listItem, level: row.level ?? 1 } : {}),
    markDefs: row.markDefs ?? [],
    children: (row.children ?? []).map((child) => ({
      _type: "span",
      _key: child._key,
      text: child.text ?? "",
      marks: child.marks ?? [],
    })),
  };
}
