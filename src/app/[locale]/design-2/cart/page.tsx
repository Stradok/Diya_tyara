"use client";

import { useMemo } from "react";
import { Minus, Plus, Trash2, Wrench } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useCart } from "@/lib/cart-context";
import { formatSar } from "@/lib/format";
import { buildOrderMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import { generateOrderId } from "@/lib/order";

export default function Design2Cart() {
  const locale = useLocale();
  const t = useTranslations("cart");
  const tw = useTranslations("whatsapp");
  const { items, setQty, removeItem, subtotal } = useCart();
  const orderId = useMemo(() => generateOrderId(), []);

  if (items.length === 0) {
    return (
      <main className="flex-1 flex flex-col items-center justify-center py-40 px-6 text-center">
        <h1 className="text-4xl font-bold tracking-[-0.04em] mb-3">{t("title")}</h1>
        <p className="text-[#525252] mb-8">{t("empty")}</p>
        <Link href="/design-2" className="inline-flex items-center justify-center bg-black text-white px-8 py-3.5 font-mono text-xs uppercase tracking-[0.1em] hover:opacity-70 transition-opacity">
          {t("continueShopping")}
        </Link>
      </main>
    );
  }

  const checkoutHref = buildWhatsAppLink(buildOrderMessage(items, subtotal, locale, tw("greeting"), orderId));

  return (
    <main className="flex-1 max-w-3xl w-full mx-auto pt-32 px-6 pb-24">
      <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.04em] mb-10">{t("title")}</h1>

      <div className="flex flex-col divide-y divide-black/10 border-y border-black/10">
        {items.map((item) => {
          const name = locale === "ar" ? item.nameAr : item.nameEn;
          return (
            <div key={item.slug} className="flex items-center gap-4 py-6">
              <div className="size-16 shrink-0 bg-[#f0f0f0] flex items-center justify-center">
                <Wrench className="size-6 text-black/25" strokeWidth={1.25} />
              </div>

              <div className="flex-1 min-w-0">
                <Link href={`/design-2/product/${item.slug}`} className="font-semibold text-sm hover:opacity-60 transition-opacity line-clamp-1">
                  {name}
                </Link>
                <div className="text-xs text-[#737373] font-mono mt-0.5">{item.partNumber}</div>
                <div className="font-semibold text-sm mt-1">{formatSar(item.priceSar, locale)}</div>
              </div>

              <div className="flex items-center border border-black shrink-0">
                <button type="button" onClick={() => setQty(item.slug, item.qty - 1)} className="flex items-center justify-center size-9 hover:bg-black hover:text-white transition-colors" aria-label="decrease">
                  <Minus className="size-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-mono">{item.qty}</span>
                <button type="button" onClick={() => setQty(item.slug, item.qty + 1)} className="flex items-center justify-center size-9 hover:bg-black hover:text-white transition-colors" aria-label="increase">
                  <Plus className="size-3.5" />
                </button>
              </div>

              <button type="button" onClick={() => removeItem(item.slug)} aria-label={t("remove")} className="flex items-center justify-center size-9 text-[#737373] hover:text-black transition-colors shrink-0">
                <Trash2 className="size-4" />
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col items-end gap-4">
        <div className="flex items-center gap-3 text-lg">
          <span className="text-[#525252] text-sm">{t("subtotal")}</span>
          <span className="text-2xl font-bold">{formatSar(subtotal, locale)}</span>
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#737373]">
          <span>{t("orderRef")}</span>
          <span className="text-black normal-case tracking-normal">{orderId}</span>
        </div>

        <a
          href={checkoutHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 font-mono text-xs uppercase tracking-[0.1em] hover:opacity-70 active:scale-[0.98] transition-all"
        >
          {t("checkoutWhatsapp")}
        </a>
        <p className="text-xs text-[#737373] max-w-sm text-end">{t("checkoutNote")}</p>
      </div>
    </main>
  );
}
