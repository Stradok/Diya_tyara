import { getLocale, getTranslations } from "next-intl/server";
import { getFeaturedCategories, getProductsByCategory, localizeCategory } from "@/lib/data";
import { CategoryCard } from "./CategoryCard";

export async function CategoryGrid() {
  const [t, locale, categories] = await Promise.all([
    getTranslations("categories"),
    getLocale(),
    getFeaturedCategories(10),
  ]);

  const withCounts = await Promise.all(
    categories.map(async (c) => ({
      ...localizeCategory(c, locale),
      count: (await getProductsByCategory(c.slug)).length,
    }))
  );

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24">
      <div className="text-center mb-10">
        <h2 className="text-2xl sm:text-3xl font-black tracking-tight">{t("title")}</h2>
        <p className="text-muted mt-2 max-w-md mx-auto text-balance">{t("subtitle")}</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {withCounts.map((c, i) => (
          <CategoryCard key={c.slug} slug={c.slug} name={c.name} count={c.count} index={i} />
        ))}
      </div>
    </section>
  );
}
