"use client";

import { useMemo } from "react";
import { Minus, Plus, Trash2, Wrench } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useCart } from "@/lib/cart-context";
import { formatSar } from "@/lib/format";
import { buildOrderMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import { generateOrderId } from "@/lib/order";

export default function Design4Cart() {
  const locale = useLocale();
  const t = useTranslations("cart");
  const tw = useTranslations("whatsapp");
  const { items, setQty, removeItem, subtotal } = useCart();
  const orderId = useMemo(() => generateOrderId(), []);

  if (items.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-16 text-center gap-4">
        <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-d4-display)" }}>{t("title")}</h1>
        <p style={{ color: "var(--d4-muted)" }}>{t("empty")}</p>
        <Link href="/design-4" className="inline-flex items-center justify-center rounded-2xl d4-raised px-6 py-3.5 text-sm font-bold">
          {t("continueShopping")}
        </Link>
      </div>
    );
  }

  const checkoutHref = buildWhatsAppLink(buildOrderMessage(items, subtotal, locale, tw("greeting"), orderId));

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-6">
      <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-d4-display)" }}>{t("title")}</h1>

      <div className="flex flex-col gap-3">
        {items.map((item) => {
          const name = locale === "ar" ? item.nameAr : item.nameEn;
          return (
            <div key={item.slug} className="rounded-3xl d4-raised p-4 flex items-center gap-3">
              <div className="size-14 shrink-0 rounded-2xl d4-debossed flex items-center justify-center">
                <Wrench className="size-5" strokeWidth={1.5} style={{ color: "var(--d4-muted)" }} />
              </div>
              <div className="flex-1 min-w-0">
                <Link href={`/design-4/product/${item.slug}`} className="font-bold text-sm line-clamp-1">{name}</Link>
                <div className="text-xs mt-0.5" style={{ color: "var(--d4-muted)" }}>{item.partNumber}</div>
                <div className="font-bold text-sm mt-1">{formatSar(item.priceSar, locale)}</div>
              </div>
              <div className="flex items-center rounded-xl d4-debossed shrink-0">
                <button type="button" onClick={() => setQty(item.slug, item.qty - 1)} className="flex items-center justify-center size-9" aria-label="decrease">
                  <Minus className="size-3.5" />
                </button>
                <span className="w-7 text-center text-sm font-bold">{item.qty}</span>
                <button type="button" onClick={() => setQty(item.slug, item.qty + 1)} className="flex items-center justify-center size-9" aria-label="increase">
                  <Plus className="size-3.5" />
                </button>
              </div>
              <button type="button" onClick={() => removeItem(item.slug)} aria-label={t("remove")} className="flex items-center justify-center size-9 shrink-0" style={{ color: "var(--d4-muted)" }}>
                <Trash2 className="size-4" />
              </button>
            </div>
          );
        })}
      </div>

      <div className="rounded-3xl d4-debossed p-5 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-sm" style={{ color: "var(--d4-muted)" }}>{t("subtotal")}</span>
          <span className="text-xl font-bold" style={{ fontFamily: "var(--font-d4-display)" }}>{formatSar(subtotal, locale)}</span>
        </div>
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wide" style={{ color: "var(--d4-muted)" }}>
          <span>{t("orderRef")}</span>
          <span style={{ color: "var(--d4-ink)" }}>{orderId}</span>
        </div>
      </div>

      <div className="relative h-14 rounded-2xl">
        <div className="d4-push-edge rounded-2xl absolute inset-0" />
        <a
          href={checkoutHref}
          target="_blank"
          rel="noopener noreferrer"
          className="d4-push-front rounded-2xl relative flex items-center justify-center h-full text-sm font-bold"
        >
          {t("checkoutWhatsapp")}
        </a>
      </div>
      <p className="text-xs text-center" style={{ color: "var(--d4-muted)" }}>{t("checkoutNote")}</p>
    </div>
  );
}
