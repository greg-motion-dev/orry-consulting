import Link from "next/link";
import { categoryHref } from "@/lib/wissen/data";
import type { Category } from "@/lib/wissen/types";

interface CategoryPillsProps {
  categories: readonly Category[];
  activeSlug: string | null;
  allLabel: string;
}

const PILL_CLASS =
  "inline-flex min-h-10 items-center rounded-full border border-brand-cyan px-5 text-xs font-medium tracking-wide uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan aria-[current=page]:bg-brand-cyan aria-[current=page]:text-white";

export function CategoryPills({ categories, activeSlug, allLabel }: CategoryPillsProps) {
  const pills = [
    { key: "all", label: allLabel, href: "/wissen", isActive: activeSlug === null },
    ...categories.map((category) => ({
      key: category.id,
      label: category.title,
      href: categoryHref(category.slug),
      isActive: category.slug === activeSlug,
    })),
  ];

  return (
    <nav aria-label="Kategorien">
      <ul className="flex flex-wrap gap-2">
        {pills.map((pill) => (
          <li key={pill.key}>
            <Link
              href={pill.href}
              scroll={false}
              {...(pill.isActive ? { "aria-current": "page" as const } : {})}
              className={`${PILL_CLASS} ${pill.isActive ? "" : "text-brand-cyan hover:bg-surface-subtle"}`}
            >
              {pill.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
