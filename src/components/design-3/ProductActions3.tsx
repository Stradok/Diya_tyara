"use client";

import { useState } from "react";
import { Minus, Plus, Check } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Product } from "@/lib/types";
import { formatSar } from "@/lib/format";
import { useCart } from "@/lib/cart-context";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function ProductActions3({ product, name }: { product: Product; name: string }) {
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
        className="inline-flex items-center justify-center gap-2 bg-white text-[#121212] px-8 py-3.5 font-[family-name:var(--font-d3-mono)] text-xs uppercase tracking-wide hover:bg-[#e7e7e7] transition-colors w-fit"
      >
        {tw("cta")}
      </a>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center ring-1 ring-white/[0.145]">
        <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="flex items-center justify-center size-12 hover:bg-white/10 transition-colors" aria-label="decrease">
          <Minus className="size-4" />
        </button>
        <span className="w-10 text-center font-[family-name:var(--font-d3-mono)] text-sm">{qty}</span>
        <button type="button" onClick={() => setQty((q) => q + 1)} className="flex items-center justify-center size-12 hover:bg-white/10 transition-colors" aria-label="increase">
          <Plus className="size-4" />
        </button>
      </div>

      <button
        type="button"
        onClick={handleAdd}
        className="inline-flex items-center justify-center gap-2 bg-white text-[#121212] px-8 py-3.5 font-[family-name:var(--font-d3-mono)] text-xs uppercase tracking-wide hover:bg-[#e7e7e7] active:scale-[0.98] transition-all"
      >
        {added ? <Check className="size-4" /> : null}
        {added ? formatSar(product.priceSar! * qty, locale) : t("addToCart")}
      </button>
    </div>
  );
}
