import { Headset, Truck, ShieldCheck, MessageCircle } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getFeaturedCategories, getProducts, getProductsByCategory, localizeCategory } from "@/lib/data";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { ProductCard5 } from "./ProductCard5";

export async function StatementSection5() {
  const t = await getTranslations("statement");
  return (
    <section className="border-t border-black/10">
      <div className="mx-auto max-w-4xl px-6 py-24 sm:py-32">
        <span className="text-xs uppercase tracking-[0.1em] text-black/40">{t("label")}</span>
        <p className="mt-6 text-[clamp(28px,4.5vw,56px)] leading-[1.15] max-w-[18ch]" style={{ fontFamily: "var(--font-d5-serif)" }}>
          {t("line1")} <span className="italic">{t("amber")}</span> {t("line2")}
        </p>
      </div>
    </section>
  );
}

export async function CatalogueGrid5() {
  const [t, allProducts] = await Promise.all([getTranslations("catalogue"), getProducts()]);
  const products = allProducts.filter((p) => p.priceSar != null).slice(0, 8);

  return (
    <section className="border-t border-black/10">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex items-end justify-between mb-12">
          <h2 className="text-3xl sm:text-4xl" style={{ fontFamily: "var(--font-d5-serif)" }}>{t("headline")}</h2>
          <Link href="/design-5/categories" className="text-xs uppercase tracking-[0.1em] text-black/40 hover:text-black transition-colors shrink-0">
            {t("browseAll")} →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-14">
          {products.map((p) => (
            <ProductCard5 key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

export async function TrustBadges5() {
  const t = await getTranslations("trust");
  const items = [
    { icon: Headset, title: t("customerService"), desc: t("customerServiceDesc") },
    { icon: Truck, title: t("fastDelivery"), desc: t("fastDeliveryDesc") },
    { icon: ShieldCheck, title: t("quality"), desc: t("qualityDesc") },
  ];

  return (
    <section className="border-t border-black/10">
      <div className="mx-auto max-w-6xl px-6 py-14 grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-black/10">
        {items.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex items-center gap-4 py-6 sm:py-0 sm:px-8 first:ps-0">
            <Icon className="size-5 text-black/60 shrink-0" strokeWidth={1.25} />
            <div>
              <div className="text-sm font-medium">{title}</div>
              <div className="text-xs text-black/40 mt-0.5">{desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export async function CategoryRoster5() {
  const [t, tc, locale, categories] = await Promise.all([
    getTranslations("roster"),
    getTranslations("categories"),
    getLocale(),
    getFeaturedCategories(9),
  ]);
  const withCounts = await Promise.all(
    categories.map(async (c) => ({ ...localizeCategory(c, locale), count: (await getProductsByCategory(c.slug)).length }))
  );

  return (
    <section className="border-t border-black/10">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <div className="mb-10">
          <span className="text-xs uppercase tracking-[0.1em] text-black/40">{t("label")}</span>
          <p className="text-black/50 text-sm mt-2 max-w-sm">{t("subtitle")}</p>
        </div>
        <div>
          {withCounts.map((c) => (
            <Link key={c.slug} href={`/design-5/category/${c.slug}`} className="group flex items-center justify-between gap-4 py-4 sm:py-5 border-b border-black/10">
              <span className="text-xl sm:text-2xl group-hover:opacity-50 transition-opacity" style={{ fontFamily: "var(--font-d5-serif)" }}>
                {c.name}
              </span>
              <span className="text-xs text-black/40 shrink-0 tabular-nums">{tc("partsCount", { count: c.count })}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function ServiceRows5() {
  const t = await getTranslations("service");
  const rows = t.raw("rows") as { k: string; v: string }[];

  return (
    <section className="border-t border-black/10">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <div className="mb-10">
          <span className="text-xs uppercase tracking-[0.1em] text-black/40">{t("label")}</span>
          <h2 className="mt-4 text-3xl sm:text-4xl" style={{ fontFamily: "var(--font-d5-serif)" }}>{t("headline")}</h2>
        </div>
        <div className="border-t border-black/10">
          {rows.map((row) => (
            <div key={row.k} className="grid grid-cols-2 gap-2 py-5 border-b border-black/10">
              <span className="text-sm sm:text-base">{row.k}</span>
              <span className="text-black/50 text-sm sm:text-base text-end">{row.v}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function CloseSection5() {
  const [t, tw] = await Promise.all([getTranslations("close"), getTranslations("whatsapp")]);

  return (
    <section className="border-t border-black/10">
      <div className="mx-auto max-w-4xl px-6 py-20 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
        <div>
          <h2 className="text-3xl sm:text-4xl max-w-md" style={{ fontFamily: "var(--font-d5-serif)" }}>{t("headline")}</h2>
          <p className="text-black/50 text-sm mt-3 max-w-sm">{t("fineprint")}</p>
        </div>
        <div className="flex items-center gap-6 shrink-0">
          <Link href="/design-5/categories" className="text-xs uppercase tracking-[0.1em] text-black/60 hover:text-black transition-colors">
            {t("browse")}
          </Link>
          <a
            href={buildWhatsAppLink(tw("greeting"))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-black text-white text-xs uppercase tracking-[0.1em] px-6 py-3 hover:opacity-80 transition-opacity"
          >
            <MessageCircle className="size-3.5" />
            {t("cta")}
          </a>
        </div>
      </div>
    </section>
  );
}
