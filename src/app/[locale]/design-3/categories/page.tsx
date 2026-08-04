import { Car } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getCategories, getProductsByCategory, localizeCategory } from "@/lib/data";

export default async function Design3Categories() {
  const [locale, categories, t] = await Promise.all([getLocale(), getCategories(), getTranslations("categories")]);
  const withCounts = await Promise.all(
    categories.map(async (c) => ({ ...localizeCategory(c, locale), count: (await getProductsByCategory(c.slug)).length }))
  );

  return (
    <main className="flex-1 pt-36 px-6 sm:px-14 pb-24">
      <h1 className="font-medium tracking-[-0.02em] text-4xl sm:text-5xl mb-12">{t("title")}</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {withCounts.map((c) => (
          <Link key={c.slug} href={`/design-3/category/${c.slug}`} className="group flex flex-col bg-[#0a0a0a] ring-1 ring-white/[0.145] hover:ring-white/30 transition-colors">
            <div className="aspect-square flex items-center justify-center bg-[#111]">
              <Car className="size-10 text-white/15 group-hover:text-[#52a8ff]/60 transition-colors" strokeWidth={1.25} />
            </div>
            <div className="p-4">
              <div className="text-sm font-medium">{c.name}</div>
              <div className="font-[family-name:var(--font-d3-mono)] text-[11px] text-[#999999] uppercase mt-1">
                {t("partsCount", { count: c.count })}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
