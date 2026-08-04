"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";

export function ProductCarousel({
  title,
  products,
  categorySlug,
}: {
  title: string;
  products: Product[];
  categorySlug?: string;
}) {
  const locale = useLocale();
  const t = useTranslations("categories");
  const isRtl = locale === "ar";
  const [emblaRef, emblaApi] = useEmblaCarousel({
    direction: isRtl ? "rtl" : "ltr",
    align: "start",
    dragFree: true,
    containScroll: "trimSnaps",
  });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    // Read Embla's initial scroll-position state once the instance exists,
    // then subscribe to its own change events — the standard pattern for
    // syncing from an external imperative library.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    onSelect();
    emblaApi.on("select", onSelect).on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  if (products.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-display font-bold text-xl sm:text-2xl tracking-[-0.02em]">{title}</h2>
        <div className="flex items-center gap-2">
          {categorySlug && (
            <Link
              href={`/category/${categorySlug}`}
              className="text-sm font-semibold text-accent hover:brightness-110 transition-all whitespace-nowrap me-2"
            >
              {t("viewAll")}
            </Link>
          )}
          <button
            type="button"
            aria-label="previous"
            disabled={!canPrev}
            onClick={() => emblaApi?.scrollPrev()}
            className="flex items-center justify-center size-8 rounded-full border border-border disabled:opacity-30 hover:border-accent/60 transition-colors"
          >
            {isRtl ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
          </button>
          <button
            type="button"
            aria-label="next"
            disabled={!canNext}
            onClick={() => emblaApi?.scrollNext()}
            className="flex items-center justify-center size-8 rounded-full border border-border disabled:opacity-30 hover:border-accent/60 transition-colors"
          >
            {isRtl ? <ChevronLeft className="size-4" /> : <ChevronRight className="size-4" />}
          </button>
        </div>
      </div>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4">
          {products.map((p, i) => (
            <div key={p.slug} className="flex-[0_0_78%] xs:flex-[0_0_60%] sm:flex-[0_0_38%] lg:flex-[0_0_23%] min-w-0">
              <ProductCard product={p} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
