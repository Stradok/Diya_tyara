import { notFound } from "next/navigation";
import { getTranslations, getLocale } from "next-intl/server";
import { getCategoryBySlug, getCategories, getProductsByCategory, localizeCategory } from "@/lib/data";
import { ProductCard } from "@/components/product/ProductCard";

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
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
    <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 py-12">
      <div className="mb-8">
        <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em]">{name}</h1>
        <p className="label-caps text-[10.5px] text-muted-2 mt-2">{t("partsCount", { count: products.length })}</p>
      </div>

      {products.length === 0 ? (
        <p className="text-muted py-16 text-center">—</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      )}
    </main>
  );
}
