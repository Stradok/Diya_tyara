"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Product } from "@/lib/types";
import { localizeProduct } from "@/lib/data";
import { ProductCard } from "./ProductCard";

export function SearchClient({ products }: { products: Product[] }) {
  const locale = useLocale();
  const t = useTranslations("hero");
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products.filter((p) => {
      const { name } = localizeProduct(p, locale);
      return (
        p.partNumber.toLowerCase().includes(q) ||
        name.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q)
      );
    });
  }, [query, products, locale]);

  return (
    <div>
      <div className="relative max-w-xl mx-auto">
        <Search className="absolute top-1/2 -translate-y-1/2 start-4 size-5 text-muted" />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("searchPlaceholder")}
          className="w-full bg-surface border border-border rounded-full py-3.5 ps-12 pe-4 text-sm focus:outline-none focus:border-accent/60 transition-colors"
        />
      </div>

      {query.trim() && (
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {results.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
          {results.length === 0 && (
            <p className="col-span-full text-center text-muted py-16">—</p>
          )}
        </div>
      )}
    </div>
  );
}
