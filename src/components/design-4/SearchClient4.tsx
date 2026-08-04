"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Product } from "@/lib/types";
import { localizeProduct } from "@/lib/data";
import { ProductCard4 } from "./ProductCard4";

export function SearchClient4({ products }: { products: Product[] }) {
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
    <>
      <div className="relative rounded-2xl d4-debossed">
        <Search className="absolute top-1/2 -translate-y-1/2 start-4 size-4.5" style={{ color: "var(--d4-muted)" }} />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("searchPlaceholder")}
          className="w-full bg-transparent py-4 ps-12 pe-4 text-sm focus:outline-none"
          style={{ color: "var(--d4-ink)" }}
        />
      </div>

      {query.trim() && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {results.map((p) => (
            <ProductCard4 key={p.slug} product={p} />
          ))}
          {results.length === 0 && <p className="col-span-full text-center py-16" style={{ color: "var(--d4-muted)" }}>—</p>}
        </div>
      )}
    </>
  );
}
