"use client";

import { useState } from "react";
import { Minus, Plus, Check } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Product } from "@/lib/types";
import { formatSar } from "@/lib/format";
import { useCart } from "@/lib/cart-context";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function ProductActions4({ product, name }: { product: Product; name: string }) {
  const locale = useLocale();
  const t = useTranslations("product");
  const tw = useTranslations("whatsapp");
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const hasPrice = product.priceSar != null;

  function handleAdd() {
    if (!hasPrice || product.priceSar == null) return;
    addItem({ slug: product.slug, partNumber: product.partNumber, nameEn: product.nameEn, nameAr: product.nameAr, priceSar: product.priceSar }, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  if (!hasPrice) {
    return (
      <a
        href={buildWhatsAppLink(`${tw("greeting")} ${product.partNumber} - ${name}`)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center rounded-2xl d4-raised px-6 py-3.5 text-sm font-bold w-fit"
      >
        {tw("cta")}
      </a>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center rounded-2xl d4-debossed">
        <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="flex items-center justify-center size-11" aria-label="decrease">
          <Minus className="size-4" />
        </button>
        <span className="w-8 text-center font-bold tabular-nums">{qty}</span>
        <button type="button" onClick={() => setQty((q) => q + 1)} className="flex items-center justify-center size-11" aria-label="increase">
          <Plus className="size-4" />
        </button>
      </div>

      <div className="relative h-12 rounded-2xl flex-1">
        <div className="d4-push-edge rounded-2xl absolute inset-0" />
        <button
          type="button"
          onClick={handleAdd}
          className={`d4-push-front rounded-2xl relative flex items-center justify-center gap-2 h-full w-full text-sm font-bold ${added ? "is-active" : ""}`}
        >
          {added ? <Check className="size-4" style={{ color: "var(--d4-amber-deep)" }} /> : null}
          {added ? formatSar(product.priceSar! * qty, locale) : t("addToCart")}
        </button>
      </div>
    </div>
  );
}
