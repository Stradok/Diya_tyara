import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getCategories, getFeaturedCategories, getProducts, getProductsByCategory, localizeCategory, localizeProduct } from "@/lib/data";
import { formatSar } from "@/lib/format";
import { ProductCard3 } from "@/components/design-3/ProductCard3";
import { StatusChip3 } from "@/components/design-3/StatusChip3";
import { TimelineBar3 } from "@/components/design-3/TimelineBar3";

export default async function Design3Home() {
  const locale = await getLocale();
  const [t, tService, allProducts, allCategories, topCategories] = await Promise.all([
    getTranslations("hero"),
    getTranslations("service"),
    getProducts(),
    getCategories(),
    getFeaturedCategories(5),
  ]);

  const categoryDemand = await Promise.all(
    topCategories.map(async (c) => ({ ...localizeCategory(c, locale), count: (await getProductsByCategory(c.slug)).length }))
  );
  const maxDemand = Math.max(...categoryDemand.map((c) => c.count), 1);

  const inventoryRows = allProducts.slice(0, 5).map((p) => ({
    ...p,
    status: p.quantity === 0 ? ("fail" as const) : p.quantity < 20 ? ("warn" as const) : ("pass" as const),
    label: p.quantity === 0 ? "Out of stock" : p.quantity < 20 ? "Low stock" : "In stock",
  }));

  const priceChanges = allProducts.filter((p) => p.compareAtPriceSar != null).slice(0, 4);

  const orders = allProducts.slice(5, 10).map((p, i) => ({
    id: `RY-${20260800 + i}`,
    product: localizeProduct(p, locale).name,
    partNumber: p.partNumber,
    status: (["pass", "warn", "pass", "fail", "pass"] as const)[i],
    label: (["Delivered", "In transit", "Delivered", "Pending", "Delivered"])[i],
    startPct: [5, 20, 10, 0, 35][i],
    widthPct: [70, 45, 60, 15, 55][i],
  }));

  const gridProducts = allProducts.filter((p) => p.priceSar != null).slice(0, 8);

  const metrics = [
    { value: String(allProducts.length), unit: "SKU", label: "Parts listed in the catalogue" },
    { value: String(allCategories.length), unit: "MODELS", label: "Toyota, Lexus & Scion models covered" },
    { value: "2", unit: "HRS", label: "Average WhatsApp response time" },
    { value: "1", unit: "CITY", label: "Riyadh delivery coverage, for now" },
  ];

  return (
    <main className="flex-1">
      <section className="relative h-[100svh] min-h-[560px] flex items-end overflow-hidden">
        <Image src="/images/hero-land-cruiser.png" alt="Toyota Land Cruiser in the desert" fill priority className="object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.76) 0%, rgba(0,0,0,0) 60%)" }} />
        <div className="relative z-10 px-6 sm:px-14 pb-20 sm:pb-24">
          <h1 className="font-medium tracking-[-0.02em] text-[32px] sm:text-[60px] leading-[1.05] max-w-[752px] text-white">
            {t("title")}
          </h1>
          <p className="text-[16px] text-[#e7e7e7] mt-4 max-w-[560px]">{t("subtitle")}</p>
          <Link
            href="/design-3/categories"
            className="inline-flex items-center gap-2 bg-white text-[#121212] px-6 py-4 text-[20px] font-medium mt-8 hover:bg-[#e7e7e7] transition-colors"
          >
            {t("cta")}
            <ArrowUpRight className="size-5" strokeWidth={2} />
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-2 sm:grid-cols-4 border-y border-white/[0.145]">
        {metrics.map((m) => (
          <div key={m.label} className="border-white/[0.145] [&:not(:last-child)]:border-r p-6 sm:p-8">
            <div className="flex items-baseline gap-1.5">
              <span className="font-[family-name:var(--font-d3-mono)] text-[56px] leading-none tracking-[-3.36px]">{m.value}</span>
              <span className="font-[family-name:var(--font-d3-mono)] text-xs text-[#999999] uppercase">{m.unit}</span>
            </div>
            <p className="text-sm text-[#999999] mt-3">{m.label}</p>
          </div>
        ))}
      </section>

      <section className="px-6 sm:px-14 py-20 grid lg:grid-cols-3 gap-5">
        <div className="bg-[#0a0a0a] ring-1 ring-white/[0.145] p-6 flex flex-col gap-3">
          <h3 className="font-medium tracking-[-0.02em] text-lg mb-1">Inventory health</h3>
          {inventoryRows.map((p) => (
            <div key={p.slug} className="flex items-center justify-between gap-3 py-2 border-t border-white/[0.08] first:border-t-0">
              <span className="text-sm truncate">{localizeProduct(p, locale).name}</span>
              <StatusChip3 status={p.status} label={p.label} />
            </div>
          ))}
        </div>

        <div className="bg-[#0a0a0a] ring-1 ring-white/[0.145] p-6 flex flex-col gap-4">
          <h3 className="font-medium tracking-[-0.02em] text-lg mb-1">Demand by model</h3>
          {categoryDemand.map((c) => (
            <div key={c.slug} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-sm">
                <span>{c.name}</span>
                <span className="font-[family-name:var(--font-d3-mono)] text-[#999999] text-xs">{c.count}</span>
              </div>
              <div className="h-1.5 bg-white/[0.08] rounded-sm overflow-hidden">
                <div className="h-full bg-[#52a8ff] rounded-sm" style={{ width: `${(c.count / maxDemand) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#0a0a0a] ring-1 ring-white/[0.145] p-6 flex flex-col gap-3">
          <h3 className="font-medium tracking-[-0.02em] text-lg mb-1">Price changes</h3>
          {priceChanges.length === 0 && <p className="text-sm text-[#999999]">No active price changes.</p>}
          {priceChanges.map((p) => {
            const dropped = p.compareAtPriceSar! > p.priceSar!;
            return (
              <div key={p.slug} className={`pl-3 border-s-2 ${dropped ? "border-[#62c073]" : "border-[#52a8ff]"} py-1`}>
                <div className="text-sm truncate">{localizeProduct(p, locale).name}</div>
                <div className="font-[family-name:var(--font-d3-mono)] text-xs text-[#999999] mt-0.5">
                  <span className="line-through">{formatSar(p.compareAtPriceSar!, locale)}</span>{" "}
                  <span className={dropped ? "text-[#62c073]" : "text-[#52a8ff]"}>{formatSar(p.priceSar!, locale)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="px-6 sm:px-14 pb-20">
        <h2 className="font-medium tracking-[-0.02em] text-2xl mb-6">Live fulfillment stream</h2>
        <div className="bg-[#0a0a0a] ring-1 ring-white/[0.145] flex flex-col lg:flex-row">
          <div className="lg:w-[240px] shrink-0 border-b lg:border-b-0 lg:border-e border-white/[0.145] flex lg:flex-col overflow-x-auto">
            {orders.map((o) => (
              <div key={o.id} className="flex items-center gap-2 px-4 py-3.5 border-b border-white/[0.08] shrink-0">
                <span className="size-1.5 rounded-full shrink-0" style={{ backgroundColor: o.status === "pass" ? "#62c073" : o.status === "warn" ? "#52a8ff" : "#999999" }} />
                <span className="font-[family-name:var(--font-d3-mono)] text-xs text-[#999999] whitespace-nowrap">{o.id}</span>
              </div>
            ))}
          </div>

          <div className="flex-1 overflow-x-auto">
            <div className="grid grid-cols-[1fr_auto_160px] gap-4 px-4 py-3 border-b border-white/[0.145] font-[family-name:var(--font-d3-mono)] text-[11px] uppercase tracking-wide text-[#999999]">
              <span>Part</span>
              <span>Status</span>
              <span>ETA</span>
            </div>
            {orders.map((o) => (
              <div key={o.id} className="grid grid-cols-[1fr_auto_160px] gap-4 px-4 py-3.5 border-b border-white/[0.08] items-center">
                <div className="min-w-0">
                  <div className="text-sm truncate">{o.product}</div>
                  <div className="font-[family-name:var(--font-d3-mono)] text-[11px] text-[#999999]">{o.partNumber}</div>
                </div>
                <StatusChip3 status={o.status} label={o.label} />
                <TimelineBar3 leftPct={o.startPct} widthPct={o.widthPct} active={o.status === "warn"} />
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs text-[#999999] mt-3">{tService("headline")} — {tService.raw("rows")[1]?.v}</p>
      </section>

      <section className="px-6 sm:px-14 pb-24">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-medium tracking-[-0.02em] text-2xl">Catalogue</h2>
          <Link href="/design-3/categories" className="font-[family-name:var(--font-d3-mono)] text-xs uppercase tracking-wide text-[#999999] hover:text-white transition-colors">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {gridProducts.map((p) => (
            <ProductCard3 key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </main>
  );
}
