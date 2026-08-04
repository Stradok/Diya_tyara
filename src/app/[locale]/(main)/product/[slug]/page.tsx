import { notFound } from "next/navigation";
import { Wrench } from "lucide-react";
import { getTranslations, getLocale } from "next-intl/server";
import {
  getProductBySlug,
  getProducts,
  getRelatedProducts,
  localizeProduct,
} from "@/lib/data";
import { formatSar } from "@/lib/format";
import { ProductDetailActions } from "@/components/product/ProductDetailActions";
import { ProductCarousel } from "@/components/product/ProductCarousel";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, locale, t] = await Promise.all([
    getProductBySlug(slug),
    getLocale(),
    getTranslations("product"),
  ]);

  if (!product) notFound();

  const { name } = localizeProduct(product, locale);
  const related = await getRelatedProducts(product);

  const details = [
    { label: t("fits"), value: product.fits.join(", ") },
    { label: t("years"), value: product.years.join(", ") },
    { label: t("engines"), value: product.engines.join(", ") },
    { label: t("material"), value: product.materials.join(", ") },
    { label: t("quantityAvailable"), value: String(product.quantity) },
  ].filter((d) => d.value);

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 grid md:grid-cols-2 gap-10">
        <div className="aspect-square rounded-lg border border-border bg-surface flex items-center justify-center">
          <Wrench className="size-24 text-foreground/20" strokeWidth={1} />
        </div>

        <div className="flex flex-col">
          <span className="label-caps text-[10.5px] text-muted-2">{product.partNumber}</span>
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em] mt-2 text-balance">
            {name}
          </h1>

          <div className="flex items-baseline gap-3 mt-5">
            {product.priceSar != null ? (
              <>
                <span className="font-display font-bold text-3xl">{formatSar(product.priceSar, locale)}</span>
                {product.compareAtPriceSar && (
                  <span className="text-muted line-through">
                    {formatSar(product.compareAtPriceSar, locale)}
                  </span>
                )}
              </>
            ) : (
              <span className="text-muted">{t("priceOnRequest")}</span>
            )}
          </div>

          <div className="mt-7">
            <ProductDetailActions product={product} name={name} />
          </div>

          {details.length > 0 && (
            <dl className="mt-9 divide-y divide-border border-t border-border">
              {details.map((d) => (
                <div key={d.label} className="flex justify-between gap-4 py-3 text-sm">
                  <dt className="text-muted-2 label-caps text-[10.5px]">{d.label}</dt>
                  <dd className="font-medium text-end">{d.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <ProductCarousel title={t("related")} products={related} />
      )}
    </main>
  );
}
