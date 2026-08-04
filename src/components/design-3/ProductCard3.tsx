"use client";

import { useState } from "react";
import { Wrench, ShoppingCart, Check } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Product } from "@/lib/types";
import { localizeProduct } from "@/lib/data";
import { formatSar } from "@/lib/format";
import { useCart } from "@/lib/cart-context";
import { StatusChip3 } from "./StatusChip3";

export function ProductCard3({ product }: { product: Product }) {
  const locale = useLocale();
  const t = useTranslations("product");
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const { name } = localizeProduct(product, locale);
  const hasPrice = product.priceSar != null;
  const stockStatus = product.quantity === 0 ? "fail" : product.quantity < 20 ? "warn" : "pass";
  const stockLabel = product.quantity === 0 ? "Out of stock" : product.quantity < 20 ? "Low stock" : "In stock";

  function handleAdd() {
    if (!hasPrice || product.priceSar == null) return;
    addItem({ slug: product.slug, partNumber: product.partNumber, nameEn: product.nameEn, nameAr: product.nameAr, priceSar: product.priceSar });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="flex flex-col bg-[#0a0a0a] ring-1 ring-white/[0.145]">
      <Link href={`/design-3/product/${product.slug}`} className="relative aspect-4/3 flex items-center justify-center bg-[#111]">
        <Wrench className="size-10 text-white/15" strokeWidth={1.25} />
        <div className="absolute top-3 start-3">
          <StatusChip3 status={stockStatus} label={stockLabel} />
        </div>
      </Link>

      <div className="flex flex-col gap-1.5 p-4">
        <Link href={`/design-3/product/${product.slug}`} className="text-[15px] font-medium leading-snug line-clamp-2 min-h-[2.5em] hover:text-[#52a8ff] transition-colors">
          {name}
        </Link>
        <span className="text-xs text-[#999999] font-[family-name:var(--font-d3-mono)]">{product.partNumber}</span>

        <div className="flex items-baseline gap-2 mt-1">
          {hasPrice ? (
            <span className="text-base font-semibold">{formatSar(product.priceSar!, locale)}</span>
          ) : (
            <span className="text-sm text-[#999999]">{t("priceOnRequest")}</span>
          )}
        </div>

        {hasPrice && (
          <button
            type="button"
            onClick={handleAdd}
            className="mt-2 inline-flex items-center justify-center gap-1.5 bg-white text-[#121212] font-[family-name:var(--font-d3-mono)] text-[12px] uppercase tracking-wide py-2.5 hover:bg-[#e7e7e7] active:scale-[0.98] transition-all"
          >
            {added ? <Check className="size-3.5" /> : <ShoppingCart className="size-3.5" />}
            {added ? "" : t("addToCart")}
          </button>
        )}
      </div>
    </div>
  );
}
