import { notFound } from "next/navigation";
import { Wrench } from "lucide-react";
import { getTranslations, getLocale } from "next-intl/server";
import { getProductBySlug, getProducts, getRelatedProducts, localizeProduct } from "@/lib/data";
import { formatSar } from "@/lib/format";
import { ProductActions5 } from "@/components/design-5/ProductActions5";
import { ProductCard5 } from "@/components/design-5/ProductCard5";
import { BlobCursorDot } from "@/components/design-5/BlobCursorDot";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export default async function Design5Product({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [product, locale, t] = await Promise.all([getProductBySlug(slug), getLocale(), getTranslations("product")]);
  if (!product) notFound();

  const { name } = localizeProduct(product, locale);
  const related = await getRelatedProducts(product, 3);

  const details = [
    { label: t("fits"), value: product.fits.join(", ") },
    { label: t("years"), value: product.years.join(", ") },
    { label: t("engines"), value: product.engines.join(", ") },
    { label: t("material"), value: product.materials.join(", ") },
    { label: t("quantityAvailable"), value: String(product.quantity) },
  ].filter((d) => d.value);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <BlobCursorDot />
      <div className="grid md:grid-cols-2 gap-14">
        <div className="aspect-square bg-black/[0.03] flex items-center justify-center">
          <Wrench className="size-24 text-black/15" strokeWidth={1} />
        </div>

        <div className="flex flex-col">
          <span className="text-xs text-black/40">{product.partNumber}</span>
          <h1 className="text-4xl sm:text-5xl mt-3 text-balance" style={{ fontFamily: "var(--font-d5-serif)" }}>{name}</h1>

          <div className="flex items-baseline gap-3 mt-6">
            {product.priceSar != null ? (
              <>
                <span className="text-2xl" style={{ fontFamily: "var(--font-d5-serif)" }}>{formatSar(product.priceSar, locale)}</span>
                {product.compareAtPriceSar && (
                  <span className="text-black/40 line-through">{formatSar(product.compareAtPriceSar, locale)}</span>
                )}
              </>
            ) : (
              <span className="text-black/50">{t("priceOnRequest")}</span>
            )}
          </div>

          <div className="mt-8">
            <ProductActions5 product={product} name={name} />
          </div>

          {details.length > 0 && (
            <dl className="mt-10 divide-y divide-black/10 border-t border-black/10">
              {details.map((d) => (
                <div key={d.label} className="flex justify-between gap-4 py-3 text-sm">
                  <dt className="text-xs text-black/40">{d.label}</dt>
                  <dd className="text-end">{d.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-24">
          <h2 className="text-2xl mb-8" style={{ fontFamily: "var(--font-d5-serif)" }}>{t("related")}</h2>
          <div className="grid sm:grid-cols-3 gap-8">
            {related.map((p) => (
              <ProductCard5 key={p.slug} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
