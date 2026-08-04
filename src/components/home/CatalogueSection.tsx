import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/types";
import { ThrowableDeck } from "@/components/product/ThrowableDeck";

export async function CatalogueSection({ products }: { products: Product[] }) {
  const t = await getTranslations("catalogue");

  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 sm:px-10 py-24 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="label-caps text-[10.5px] text-muted-2">{t("label")}</span>
          <h2 className="mt-5 font-display font-bold tracking-[-0.02em] text-3xl sm:text-4xl leading-[1.1] max-w-md">
            {t("headline")}
          </h2>
          <p className="mt-5 text-muted max-w-sm text-sm leading-relaxed">{t("lede")}</p>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
            <Link
              href="/categories"
              className="inline-flex items-center gap-2 rounded-full bg-accent text-accent-foreground label-caps text-[10.5px] px-6 py-3 hover:brightness-110 transition-all"
            >
              {t("cta")}
            </Link>
            <Link
              href="/search"
              className="inline-flex items-center gap-1.5 label-caps text-[10.5px] text-foreground/80 hover:text-accent transition-colors"
            >
              {t("browseAll")}
              <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
            </Link>
          </div>
        </div>

        <ThrowableDeck products={products} />
      </div>
    </section>
  );
}
