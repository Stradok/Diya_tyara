"use client";

import { useMemo } from "react";
import { Minus, Plus, Trash2, Wrench, ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useCart } from "@/lib/cart-context";
import { formatSar } from "@/lib/format";
import { buildOrderMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import { generateOrderId } from "@/lib/order";

export default function Design3Cart() {
  const locale = useLocale();
  const t = useTranslations("cart");
  const tw = useTranslations("whatsapp");
  const { items, setQty, removeItem, subtotal } = useCart();
  const orderId = useMemo(() => generateOrderId(), []);

  if (items.length === 0) {
    return (
      <main className="flex-1 flex flex-col items-center justify-center py-40 px-6 text-center">
        <h1 className="font-medium tracking-[-0.02em] text-3xl mb-3">{t("title")}</h1>
        <p className="text-[#999999] mb-8">{t("empty")}</p>
        <Link href="/design-3" className="inline-flex items-center gap-2 bg-white text-[#121212] px-8 py-3.5 font-[family-name:var(--font-d3-mono)] text-xs uppercase tracking-wide hover:bg-[#e7e7e7] transition-colors">
          {t("continueShopping")}
        </Link>
      </main>
    );
  }

  const checkoutHref = buildWhatsAppLink(buildOrderMessage(items, subtotal, locale, tw("greeting"), orderId));

  return (
    <main className="flex-1 max-w-3xl w-full mx-auto pt-36 px-6 pb-24">
      <h1 className="font-medium tracking-[-0.02em] text-4xl mb-10">{t("title")}</h1>

      <div className="flex flex-col bg-[#0a0a0a] ring-1 ring-white/[0.145] divide-y divide-white/[0.08]">
        {items.map((item) => {
          const name = locale === "ar" ? item.nameAr : item.nameEn;
          return (
            <div key={item.slug} className="flex items-center gap-4 p-5">
              <div className="size-16 shrink-0 bg-[#111] flex items-center justify-center">
                <Wrench className="size-6 text-white/15" strokeWidth={1.25} />
              </div>
              <div className="flex-1 min-w-0">
                <Link href={`/design-3/product/${item.slug}`} className="font-medium text-sm hover:text-[#52a8ff] transition-colors line-clamp-1">
                  {name}
                </Link>
                <div className="text-xs text-[#999999] font-[family-name:var(--font-d3-mono)] mt-0.5">{item.partNumber}</div>
                <div className="font-semibold text-sm mt-1">{formatSar(item.priceSar, locale)}</div>
              </div>
              <div className="flex items-center ring-1 ring-white/[0.145] shrink-0">
                <button type="button" onClick={() => setQty(item.slug, item.qty - 1)} className="flex items-center justify-center size-9 hover:bg-white/10 transition-colors" aria-label="decrease">
                  <Minus className="size-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-[family-name:var(--font-d3-mono)]">{item.qty}</span>
                <button type="button" onClick={() => setQty(item.slug, item.qty + 1)} className="flex items-center justify-center size-9 hover:bg-white/10 transition-colors" aria-label="increase">
                  <Plus className="size-3.5" />
                </button>
              </div>
              <button type="button" onClick={() => removeItem(item.slug)} aria-label={t("remove")} className="flex items-center justify-center size-9 text-[#999999] hover:text-white transition-colors shrink-0">
                <Trash2 className="size-4" />
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col items-end gap-4">
        <div className="flex items-center gap-3 text-lg">
          <span className="text-[#999999] text-sm">{t("subtotal")}</span>
          <span className="text-2xl font-semibold">{formatSar(subtotal, locale)}</span>
        </div>
        <div className="flex items-center gap-2 font-[family-name:var(--font-d3-mono)] text-[11px] uppercase tracking-wide text-[#999999]">
          <span>{t("orderRef")}</span>
          <span className="text-white normal-case tracking-normal">{orderId}</span>
        </div>
        <a
          href={checkoutHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-white text-[#121212] px-8 py-4 font-[family-name:var(--font-d3-mono)] text-xs uppercase tracking-wide hover:bg-[#e7e7e7] active:scale-[0.98] transition-all"
        >
          {t("checkoutWhatsapp")}
          <ArrowUpRight className="size-4" strokeWidth={2} />
        </a>
        <p className="text-xs text-[#999999] max-w-sm text-end">{t("checkoutNote")}</p>
      </div>
    </main>
  );
}
