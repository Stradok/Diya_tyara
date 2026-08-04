"use client";

import { Link } from "@/i18n/navigation";

export function CategoryChips4({
  categories,
  activeSlug,
}: {
  categories: { slug: string; name: string }[];
  activeSlug?: string;
}) {
  return (
    <div className="flex gap-3 overflow-x-auto scrollbar-none -mx-5 px-5 py-1">
      <Link
        href="/design-4/categories"
        className={`shrink-0 rounded-xl px-4 py-2 text-sm font-bold flex items-center gap-2 ${!activeSlug ? "d4-pressed" : "d4-raised"}`}
      >
        {!activeSlug && <span className="size-1.5 rounded-full" style={{ backgroundColor: "var(--d4-amber)", boxShadow: "0 0 4px var(--d4-amber-glow)" }} />}
        All
      </Link>
      {categories.map((c) => {
        const active = c.slug === activeSlug;
        return (
          <Link
            key={c.slug}
            href={`/design-4/category/${c.slug}`}
            className={`shrink-0 rounded-xl px-4 py-2 text-sm font-bold flex items-center gap-2 ${active ? "d4-pressed" : "d4-raised"}`}
          >
            {active && <span className="size-1.5 rounded-full" style={{ backgroundColor: "var(--d4-amber)", boxShadow: "0 0 4px var(--d4-amber-glow)" }} />}
            <span style={active ? undefined : { color: "var(--d4-muted)" }}>{c.name}</span>
          </Link>
        );
      })}
    </div>
  );
}
