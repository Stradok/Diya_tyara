import { notFound } from "next/navigation";
import { getTranslations, getLocale } from "next-intl/server";
import { getCategoryBySlug, getCategories, getProductsByCategory, localizeCategory } from "@/lib/data";
import { ProductTile } from "@/components/design-2/ProductTile";

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export default async function Design2Category({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [category, locale, products, t] = await Promise.all([
    getCategoryBySlug(slug),
    getLocale(),
    getProductsByCategory(slug),
    getTranslations("categories"),
  ]);

  if (!category) notFound();
  const { name } = localizeCategory(category, locale);

  return (
    <main className="flex-1 pt-32 px-6 sm:px-10 pb-24">
      <div className="mb-14">
        <h1 className="text-5xl sm:text-6xl font-bold tracking-[-0.05em]">{name}</h1>
        <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#737373] mt-3">
          {t("partsCount", { count: products.length })}
        </p>
      </div>

      {products.length === 0 ? (
        <p className="text-[#737373] py-16 text-center">—</p>
      ) : (
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {products.map((p) => (
            <ProductTile key={p.slug} product={p} locale={locale} />
          ))}
        </div>
      )}
    </main>
  );
}
