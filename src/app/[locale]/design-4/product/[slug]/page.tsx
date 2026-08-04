import { notFound } from "next/navigation";
import { Wrench } from "lucide-react";
import { getTranslations, getLocale } from "next-intl/server";
import { getProductBySlug, getProducts, getRelatedProducts, localizeProduct } from "@/lib/data";
import { formatSar } from "@/lib/format";
import { ProductActions4 } from "@/components/design-4/ProductActions4";
import { ProductCard4 } from "@/components/design-4/ProductCard4";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export default async function Design4Product({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [product, locale, t] = await Promise.all([getProductBySlug(slug), getLocale(), getTranslations("product")]);
  if (!product) notFound();

  const { name } = localizeProduct(product, locale);
  const related = await getRelatedProducts(product, 2);

  const details = [
    { label: t("fits"), value: product.fits.join(", ") },
    { label: t("years"), value: product.years.join(", ") },
    { label: t("engines"), value: product.engines.join(", ") },
    { label: t("material"), value: product.materials.join(", ") },
    { label: t("quantityAvailable"), value: String(product.quantity) },
  ].filter((d) => d.value);

  return (
    <>
      <div className="lg:grid lg:grid-cols-2 lg:gap-10 lg:items-start">
        <div className="rounded-3xl d4-raised p-6 flex flex-col items-center">
          <div className="size-28 lg:size-40 rounded-full d4-debossed flex items-center justify-center">
            <Wrench className="size-11 lg:size-16" strokeWidth={1.5} style={{ color: "var(--d4-muted)" }} />
          </div>
        </div>

        <div className="flex flex-col gap-6 mt-6 lg:mt-0">
          <div>
            <span className="text-xs font-bold uppercase tracking-wide" style={{ color: "var(--d4-muted)" }}>{product.partNumber}</span>
            <h1 className="text-[26px] font-bold leading-tight mt-1.5" style={{ fontFamily: "var(--font-d4-display)" }}>{name}</h1>
            <div className="flex items-baseline gap-3 mt-4">
              {product.priceSar != null ? (
                <>
                  <span className="text-2xl font-bold" style={{ fontFamily: "var(--font-d4-display)" }}>{formatSar(product.priceSar, locale)}</span>
                  {product.compareAtPriceSar && (
                    <span className="text-sm line-through" style={{ color: "var(--d4-muted)" }}>{formatSar(product.compareAtPriceSar, locale)}</span>
                  )}
                </>
              ) : (
                <span style={{ color: "var(--d4-muted)" }}>{t("priceOnRequest")}</span>
              )}
            </div>
          </div>

          <ProductActions4 product={product} name={name} />

          {details.length > 0 && (
            <div className="rounded-3xl d4-debossed p-5 flex flex-col gap-3">
              {details.map((d) => (
                <div key={d.label} className="flex justify-between gap-4 text-sm">
                  <dt className="text-xs font-bold uppercase tracking-wide" style={{ color: "var(--d4-muted)" }}>{d.label}</dt>
                  <dd className="font-semibold text-end">{d.value}</dd>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <div className="flex flex-col gap-3">
          <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "var(--d4-muted)" }}>{t("related")}</span>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {related.map((p) => (
              <ProductCard4 key={p.slug} product={p} />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
