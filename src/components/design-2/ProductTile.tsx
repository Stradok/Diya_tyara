import { Wrench, ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Product } from "@/lib/types";
import { localizeProduct } from "@/lib/data";

export function ProductTile({ product, locale }: { product: Product; locale: string }) {
  const { name } = localizeProduct(product, locale);
  const category = product.fits[0] ?? product.categories[0] ?? "";
  const yearRange = product.years[0] ?? "";

  return (
    <Link href={`/design-2/product/${product.slug}`} className="group flex flex-col">
      <div className="relative aspect-4/3 rounded-md bg-[#f0f0f0] overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <Wrench className="size-14 text-black/15 group-hover:scale-110 transition-transform duration-700" strokeWidth={1} />
        </div>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
        <div className="absolute top-4 end-4 size-10 rounded-full bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <ArrowUpRight className="size-4" strokeWidth={1.75} />
        </div>
      </div>

      <div className="flex items-baseline justify-between gap-3 border-t border-black/10 mt-4 pt-3">
        <div className="min-w-0">
          <div className="text-2xl font-semibold tracking-[-0.02em] leading-tight truncate">{name}</div>
          <div className="text-sm text-[#525252] mt-0.5 truncate">{category}</div>
        </div>
        <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#525252] shrink-0">{yearRange}</span>
      </div>
    </Link>
  );
}
