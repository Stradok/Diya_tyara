import { getLocale, getTranslations } from "next-intl/server";
import { Car } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getCategories, getProductsByCategory, localizeCategory } from "@/lib/data";

export default async function Design2Categories() {
  const [locale, categories, t] = await Promise.all([
    getLocale(),
    getCategories(),
    getTranslations("categories"),
  ]);

  const withCounts = await Promise.all(
    categories.map(async (c) => ({
      ...localizeCategory(c, locale),
      count: (await getProductsByCategory(c.slug)).length,
    }))
  );

  return (
    <main className="flex-1 pt-32 px-6 sm:px-10 pb-24">
      <h1 className="text-5xl sm:text-6xl font-bold tracking-[-0.05em] mb-14">{t("title")}</h1>
      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
        {withCounts.map((c) => (
          <Link key={c.slug} href={`/design-2/category/${c.slug}`} className="group flex flex-col">
            <div className="relative aspect-square rounded-md bg-[#f0f0f0] overflow-hidden flex items-center justify-center">
              <Car className="size-12 text-black/15 group-hover:scale-110 transition-transform duration-700" strokeWidth={1} />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
            </div>
            <div className="border-t border-black/10 mt-3 pt-2">
              <div className="font-semibold tracking-[-0.02em]">{c.name}</div>
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#737373] mt-0.5">
                {t("partsCount", { count: c.count })}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
