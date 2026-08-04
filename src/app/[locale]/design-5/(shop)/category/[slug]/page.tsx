import { notFound } from "next/navigation";
import { getTranslations, getLocale } from "next-intl/server";
import { getCategoryBySlug, getCategories, getProductsByCategory, localizeCategory } from "@/lib/data";
import { ProductCard5 } from "@/components/design-5/ProductCard5";
import { BlobCursorDot } from "@/components/design-5/BlobCursorDot";

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export default async function Design5Category({ params }: { params: Promise<{ slug: string }> }) {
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
    <div className="mx-auto max-w-6xl px-6 py-16">
      <BlobCursorDot />
      <div className="mb-14">
        <h1 className="text-4xl sm:text-5xl" style={{ fontFamily: "var(--font-d5-serif)" }}>{name}</h1>
        <p className="text-sm text-black/40 mt-3">{t("partsCount", { count: products.length })}</p>
      </div>
      {products.length === 0 ? (
        <p className="text-black/40 py-16 text-center">—</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12">
          {products.map((p) => (
            <ProductCard5 key={p.slug} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
