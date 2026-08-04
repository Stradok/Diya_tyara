"use client";

import { useState } from "react";
import { Wrench, Check } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Product } from "@/lib/types";
import { localizeProduct } from "@/lib/data";
import { formatSar } from "@/lib/format";
import { useCart } from "@/lib/cart-context";
import { RockerToggle4 } from "./RockerToggle4";

export function ProductCard4({ product, featured = false }: { product: Product; featured?: boolean }) {
  const locale = useLocale();
  const t = useTranslations("product");
  const { addItem } = useCart();
  const [saved, setSaved] = useState(false);
  const [added, setAdded] = useState(false);
  const { name } = localizeProduct(product, locale);
  const hasPrice = product.priceSar != null;
  const stockPct = Math.min(100, Math.round((product.quantity / 150) * 100));

  function handleAdd() {
    if (!hasPrice || product.priceSar == null) return;
    addItem({ slug: product.slug, partNumber: product.partNumber, nameEn: product.nameEn, nameAr: product.nameAr, priceSar: product.priceSar });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className={`rounded-3xl d4-raised p-4 flex flex-col gap-3 ${featured ? "sm:col-span-2" : ""}`}>
      <div className="flex items-start justify-between gap-2">
        <Link href={`/design-4/product/${product.slug}`} className="relative size-11 shrink-0 rounded-2xl d4-debossed flex items-center justify-center">
          <Wrench className="size-5" strokeWidth={1.75} style={{ color: "var(--d4-muted)" }} />
        </Link>
        <RockerToggle4 on={saved} onToggle={() => setSaved((v) => !v)} label="Save" />
      </div>

      <div className="min-w-0">
        <Link href={`/design-4/product/${product.slug}`} className="text-[14px] font-bold leading-snug line-clamp-2 block" style={{ fontFamily: "var(--font-d4-display)" }}>
          {name}
        </Link>
        <div className="text-xs mt-0.5 truncate" style={{ color: "var(--d4-muted)" }}>
          {product.fits[0] ?? product.partNumber}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wide" style={{ color: "var(--d4-muted)" }}>
          <span>Stock</span>
          <span>{stockPct}%</span>
        </div>
        <div className="relative h-3 rounded-full d4-debossed">
          <div
            className="absolute inset-y-0 start-0 rounded-full"
            style={{ width: `${stockPct}%`, background: "linear-gradient(180deg,#ffbf52,#f5a11c)", boxShadow: "0 0 6px var(--d4-amber-glow)" }}
          />
          <div className="absolute top-1/2 -translate-y-1/2 size-5 rounded-full d4-metal" style={{ insetInlineStart: `calc(${stockPct}% - 10px)` }} />
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 mt-1">
        <span className="text-lg font-bold" style={{ fontFamily: "var(--font-d4-display)" }}>
          {hasPrice ? formatSar(product.priceSar!, locale) : t("priceOnRequest")}
        </span>
        {hasPrice && (
          <div className="relative h-10 rounded-xl shrink-0">
            <div className="d4-push-edge rounded-xl absolute inset-0" />
            <button
              type="button"
              onClick={handleAdd}
              className={`d4-push-front rounded-xl relative flex items-center justify-center gap-1.5 h-full px-4 text-xs font-bold ${added ? "is-active" : ""}`}
            >
              {added ? <Check className="size-3.5" style={{ color: "var(--d4-amber-deep)" }} /> : null}
              {added ? "Added" : t("addToCart")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
