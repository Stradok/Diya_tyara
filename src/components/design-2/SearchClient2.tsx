"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Product } from "@/lib/types";
import { localizeProduct } from "@/lib/data";
import { ProductTile } from "./ProductTile";

export function SearchClient2({ products }: { products: Product[] }) {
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
        <Search className="absolute top-1/2 -translate-y-1/2 start-4 size-5 text-[#737373]" />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("searchPlaceholder")}
          className="w-full bg-transparent border border-black py-4 ps-12 pe-4 text-sm focus:outline-none placeholder:text-[#737373] transition-colors"
        />
      </div>

      {query.trim() && (
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {results.map((p) => (
            <ProductTile key={p.slug} product={p} locale={locale} />
          ))}
          {results.length === 0 && <p className="col-span-full text-center text-[#737373] py-16">—</p>}
        </div>
      )}
    </div>
  );
}
