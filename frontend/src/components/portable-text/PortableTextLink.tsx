import Link from "next/link";
import type { PortableTextMarkComponentProps } from "@portabletext/react";

interface LinkMark {
  _type: "link";
  href: string;
}

const LINK_CLASS =
  "font-medium text-brand-cyan underline underline-offset-2 hover:text-brand-cyan-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan";

export function PortableTextLink({ value, children }: PortableTextMarkComponentProps<LinkMark>) {
  const href = value?.href ?? "";
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={LINK_CLASS}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
      {children}
    </a>
  );
}
