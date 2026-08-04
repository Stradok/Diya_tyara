"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Product } from "@/lib/types";
import { localizeProduct } from "@/lib/data";
import { ProductCard5 } from "./ProductCard5";

export function SearchClient5({ products }: { products: Product[] }) {
  const locale = useLocale();
  const t = useTranslations("hero");
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products.filter((p) => {
      const { name } = localizeProduct(p, locale);
      return p.partNumber.toLowerCase().includes(q) || name.toLowerCase().includes(q) || p.nameEn.toLowerCase().includes(q);
    });
  }, [query, products, locale]);

  return (
    <div>
      <div className="relative max-w-xl mx-auto">
        <Search className="absolute top-1/2 -translate-y-1/2 start-4 size-5 text-black/40" />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("searchPlaceholder")}
          className="w-full bg-transparent border-b border-black/20 py-4 ps-10 pe-4 text-sm focus:outline-none focus:border-black transition-colors"
        />
      </div>

      {query.trim() && (
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12">
          {results.map((p) => (
            <ProductCard5 key={p.slug} product={p} />
          ))}
          {results.length === 0 && <p className="col-span-full text-center text-black/40 py-16">—</p>}
        </div>
      )}
    </div>
  );
}
