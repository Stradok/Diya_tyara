"use client";

import { useState } from "react";
import { Wrench, Check } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Product } from "@/lib/types";
import { localizeProduct } from "@/lib/data";
import { formatSar } from "@/lib/format";
import { useCart } from "@/lib/cart-context";

export function ProductCard5({ product }: { product: Product }) {
  const locale = useLocale();
  const t = useTranslations("product");
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const { name } = localizeProduct(product, locale);
  const hasPrice = product.priceSar != null;

  function handleAdd() {
    if (!hasPrice || product.priceSar == null) return;
    addItem({ slug: product.slug, partNumber: product.partNumber, nameEn: product.nameEn, nameAr: product.nameAr, priceSar: product.priceSar });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="group flex flex-col">
      <Link href={`/design-5/product/${product.slug}`} className="relative aspect-4/3 flex items-center justify-center bg-black/[0.03] overflow-hidden">
        <Wrench className="size-10 text-black/15 group-hover:scale-105 transition-transform duration-500" strokeWidth={1} />
      </Link>
      <div className="flex flex-col gap-1 pt-3">
        <Link href={`/design-5/product/${product.slug}`} className="text-[15px] leading-snug line-clamp-2 hover:opacity-60 transition-opacity">
          {name}
        </Link>
        <span className="text-xs text-black/40">{product.partNumber}</span>
        <div className="flex items-center justify-between mt-1.5">
          <span className="text-base" style={{ fontFamily: "var(--font-d5-serif)" }}>
            {hasPrice ? formatSar(product.priceSar!, locale) : t("priceOnRequest")}
          </span>
          {hasPrice && (
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.05em] border-b border-black hover:opacity-50 transition-opacity"
            >
              {added ? <Check className="size-3" /> : null}
              {added ? "Added" : t("addToCart")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
