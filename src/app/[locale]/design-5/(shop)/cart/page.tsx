"use client";

import { useMemo } from "react";
import { Minus, Plus, Trash2, Wrench } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useCart } from "@/lib/cart-context";
import { formatSar } from "@/lib/format";
import { buildOrderMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import { generateOrderId } from "@/lib/order";
import { BlobCursorDot } from "@/components/design-5/BlobCursorDot";

export default function Design5Cart() {
  const locale = useLocale();
  const t = useTranslations("cart");
  const tw = useTranslations("whatsapp");
  const { items, setQty, removeItem, subtotal } = useCart();
  const orderId = useMemo(() => generateOrderId(), []);

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-40 px-6 text-center">
        <BlobCursorDot />
        <h1 className="text-3xl mb-3" style={{ fontFamily: "var(--font-d5-serif)" }}>{t("title")}</h1>
        <p className="text-black/50 mb-8">{t("empty")}</p>
        <Link href="/design-5" className="inline-flex items-center justify-center bg-black text-white px-8 py-3.5 text-sm uppercase tracking-[0.05em] hover:opacity-80 transition-opacity">
          {t("continueShopping")}
        </Link>
      </div>
    );
  }

  const checkoutHref = buildWhatsAppLink(buildOrderMessage(items, subtotal, locale, tw("greeting"), orderId));

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <BlobCursorDot />
      <h1 className="text-4xl sm:text-5xl mb-10" style={{ fontFamily: "var(--font-d5-serif)" }}>{t("title")}</h1>

      <div className="flex flex-col divide-y divide-black/10 border-y border-black/10">
        {items.map((item) => {
          const name = locale === "ar" ? item.nameAr : item.nameEn;
          return (
            <div key={item.slug} className="flex items-center gap-4 py-6">
              <div className="size-16 shrink-0 bg-black/[0.03] flex items-center justify-center">
                <Wrench className="size-6 text-black/20" strokeWidth={1.25} />
              </div>
              <div className="flex-1 min-w-0">
                <Link href={`/design-5/product/${item.slug}`} className="text-sm hover:opacity-60 transition-opacity line-clamp-1">{name}</Link>
                <div className="text-xs text-black/40 mt-0.5">{item.partNumber}</div>
                <div className="text-sm mt-1">{formatSar(item.priceSar, locale)}</div>
              </div>
              <div className="flex items-center border border-black/20 shrink-0">
                <button type="button" onClick={() => setQty(item.slug, item.qty - 1)} className="flex items-center justify-center size-9 hover:bg-black/5 transition-colors" aria-label="decrease">
                  <Minus className="size-3.5" />
                </button>
                <span className="w-8 text-center text-sm">{item.qty}</span>
                <button type="button" onClick={() => setQty(item.slug, item.qty + 1)} className="flex items-center justify-center size-9 hover:bg-black/5 transition-colors" aria-label="increase">
                  <Plus className="size-3.5" />
                </button>
              </div>
              <button type="button" onClick={() => removeItem(item.slug)} aria-label={t("remove")} className="flex items-center justify-center size-9 text-black/40 hover:text-black transition-colors shrink-0">
                <Trash2 className="size-4" />
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col items-end gap-4">
        <div className="flex items-center gap-3">
          <span className="text-sm text-black/50">{t("subtotal")}</span>
          <span className="text-2xl" style={{ fontFamily: "var(--font-d5-serif)" }}>{formatSar(subtotal, locale)}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-black/40">
          <span>{t("orderRef")}</span>
          <span className="text-black">{orderId}</span>
        </div>
        <a
          href={checkoutHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 text-sm uppercase tracking-[0.05em] hover:opacity-80 active:scale-[0.98] transition-all"
        >
          {t("checkoutWhatsapp")}
        </a>
        <p className="text-xs text-black/40 max-w-sm text-end">{t("checkoutNote")}</p>
      </div>
    </div>
  );
}
