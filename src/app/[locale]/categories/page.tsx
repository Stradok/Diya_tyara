import { getLocale, getTranslations } from "next-intl/server";
import { getCategories, getProductsByCategory, localizeCategory } from "@/lib/data";
import { CategoryCard } from "@/components/home/CategoryCard";

export default async function CategoriesPage() {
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
    <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 py-12">
      <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em] mb-8">{t("title")}</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {withCounts.map((c, i) => (
          <CategoryCard key={c.slug} slug={c.slug} name={c.name} count={c.count} index={i} />
        ))}
      </div>
    </main>
  );
}
