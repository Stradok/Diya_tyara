"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, ShoppingCart, Check, Wrench } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Product } from "@/lib/types";
import { localizeProduct } from "@/lib/data";
import { formatSar } from "@/lib/format";
import { useCart } from "@/lib/cart-context";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const locale = useLocale();
  const t = useTranslations("product");
  const tw = useTranslations("whatsapp");
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const [liked, setLiked] = useState(false);

  const { name } = localizeProduct(product, locale);
  const hasPrice = product.priceSar != null;

  function handleAdd() {
    if (!hasPrice || product.priceSar == null) return;
    addItem({
      slug: product.slug,
      partNumber: product.partNumber,
      nameEn: product.nameEn,
      nameAr: product.nameAr,
      priceSar: product.priceSar,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: (index % 6) * 0.05 }}
      className="group relative flex flex-col rounded-2xl border border-border bg-surface overflow-hidden hover:border-accent/50 transition-colors"
    >
      <button
        type="button"
        onClick={() => setLiked((v) => !v)}
        aria-label="wishlist"
        className="absolute top-2.5 end-2.5 z-10 flex items-center justify-center size-8 rounded-full bg-background/70 backdrop-blur hover:bg-background transition-colors"
      >
        <Heart
          className={`size-4 transition-colors ${liked ? "fill-accent text-accent" : "text-foreground/70"}`}
        />
      </button>

      <Link href={`/product/${product.slug}`} className="relative aspect-4/3 flex items-center justify-center bg-surface-2 overflow-hidden">
        <Wrench className="size-10 text-foreground/25 group-hover:text-accent/50 group-hover:scale-110 transition-all duration-300" strokeWidth={1.25} />
        {!hasPrice && (
          <span className="absolute bottom-2 start-2 text-[11px] font-medium px-2 py-0.5 rounded-full bg-background/80 text-muted">
            {t("priceOnRequest")}
          </span>
        )}
      </Link>

      <div className="flex flex-col gap-1.5 p-4">
        <Link href={`/product/${product.slug}`} className="font-semibold text-sm leading-snug line-clamp-2 min-h-[2.5em] hover:text-accent transition-colors">
          {name}
        </Link>
        <span className="text-xs text-muted font-mono">{product.partNumber}</span>

        <div className="flex items-baseline gap-2 mt-1">
          {hasPrice ? (
            <>
              <span className="font-bold text-base">{formatSar(product.priceSar!, locale)}</span>
              {product.compareAtPriceSar && (
                <span className="text-xs text-muted line-through">
                  {formatSar(product.compareAtPriceSar, locale)}
                </span>
              )}
            </>
          ) : (
            <span className="text-sm text-muted">—</span>
          )}
        </div>

        {hasPrice ? (
          <button
            type="button"
            onClick={handleAdd}
            className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-accent text-accent-foreground text-sm font-bold py-2.5 hover:brightness-110 active:scale-[0.98] transition-all"
          >
            {added ? <Check className="size-4" /> : <ShoppingCart className="size-4" />}
            {added ? "" : t("addToCart")}
          </button>
        ) : (
          <a
            href={buildWhatsAppLink(`${tw("greeting")} ${product.partNumber} - ${name}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full border border-border text-sm font-semibold py-2.5 hover:border-accent/60 hover:text-accent transition-colors"
          >
            {tw("cta")}
          </a>
        )}
      </div>
    </motion.div>
  );
}
