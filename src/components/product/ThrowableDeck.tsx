"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Wrench } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Product } from "@/lib/types";
import { localizeProduct } from "@/lib/data";
import { formatSar } from "@/lib/format";

const THROW_DISTANCE = 640;

function DeckCard({
  product,
  position,
  isTop,
  onThrow,
}: {
  product: Product;
  position: number;
  isTop: boolean;
  onThrow: (direction: 1 | -1) => void;
}) {
  const locale = useLocale();
  const { name } = localizeProduct(product, locale);
  const x = useMotionValue(0);
  const rotateDrag = useTransform(x, [-300, 300], [-16, 16]);
  const [dragging, setDragging] = useState(false);
  const [thrown, setThrown] = useState<1 | -1 | null>(null);

  const stackRotate = position % 2 === 0 ? position * 1.6 : -position * 1.6;
  const stackX = position * 5;
  const stackY = -position * 5;
  const stackScale = 1 - position * 0.035;

  const handleDragEnd = useCallback(
    (_: unknown, info: { offset: { x: number }; velocity: { x: number } }) => {
      setDragging(false);
      const passedThreshold = Math.abs(info.offset.x) > 64 || Math.abs(info.velocity.x) > 500;
      if (passedThreshold) {
        const dir: 1 | -1 = info.offset.x > 0 ? 1 : -1;
        setThrown(dir);
        setTimeout(() => {
          onThrow(dir);
          setThrown(null);
          x.set(0);
        }, 260);
      } else {
        x.set(0);
      }
    },
    [onThrow, x]
  );

  if (!isTop) {
    return (
      <div
        className="absolute inset-0 rounded-lg border border-border bg-surface overflow-hidden"
        style={{
          transform: `translate(${stackX}px, ${stackY}px) rotate(${stackRotate}deg) scale(${stackScale})`,
        }}
        aria-hidden
      >
        <CardFace name={name} product={product} locale={locale} />
      </div>
    );
  }

  return (
    <motion.div
      className="absolute inset-0 rounded-lg border border-border-strong bg-surface overflow-hidden cursor-grab active:cursor-grabbing shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)]"
      style={{
        x: thrown ? undefined : x,
        rotate: thrown ? undefined : rotateDrag,
        touchAction: "pan-y",
      }}
      drag="x"
      dragElastic={0.6}
      dragMomentum={false}
      onDragStart={() => setDragging(true)}
      onDragEnd={handleDragEnd}
      animate={
        thrown
          ? { x: thrown * THROW_DISTANCE, y: -60, rotate: thrown * 28, opacity: 0 }
          : { x: 0, rotate: 0, opacity: 1 }
      }
      transition={dragging ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 30 }}
    >
      <Link
        href={`/product/${product.slug}`}
        draggable={false}
        onClickCapture={(e) => {
          if (dragging) e.preventDefault();
        }}
        className="block size-full"
      >
        <CardFace name={name} product={product} locale={locale} />
      </Link>
    </motion.div>
  );
}

function CardFace({
  name,
  product,
  locale,
}: {
  name: string;
  product: Product;
  locale: string;
}) {
  return (
    <div className="flex flex-col size-full select-none">
      <div className="flex-1 flex items-center justify-center bg-surface-2">
        <Wrench className="size-16 text-foreground/15" strokeWidth={1} />
      </div>
      <div className="p-5 border-t border-border">
        <div className="label-caps text-[10.5px] text-muted-2">{product.partNumber}</div>
        <div className="font-display font-semibold text-lg mt-1 line-clamp-1">{name}</div>
        <div className="mt-1 font-medium text-accent">
          {product.priceSar != null ? formatSar(product.priceSar, locale) : "—"}
        </div>
      </div>
    </div>
  );
}

export function ThrowableDeck({ products }: { products: Product[] }) {
  const t = useTranslations("catalogue");
  const [order, setOrder] = useState<number[]>(() => products.map((_, i) => i));
  const deckRef = useRef<HTMLDivElement>(null);

  const cycle = useCallback((dir: 1 | -1) => {
    setOrder((prev) => {
      if (dir === 1) return [...prev.slice(1), prev[0]];
      return [prev[prev.length - 1], ...prev.slice(0, -1)];
    });
  }, []);

  const visible = useMemo(() => order.slice(0, 5), [order]);
  const activeIndex = order[0] ?? 0;

  return (
    <div>
      <div
        ref={deckRef}
        tabIndex={0}
        role="group"
        aria-label={t("headline")}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") cycle(1);
          if (e.key === "ArrowLeft") cycle(-1);
        }}
        className="relative aspect-square w-full max-w-sm mx-auto outline-none focus-visible:ring-1 focus-visible:ring-accent/60 rounded-lg"
      >
        {visible.map((productIndex, stackPos) => (
          <DeckCard
            key={products[productIndex].slug}
            product={products[productIndex]}
            position={stackPos}
            isTop={stackPos === 0}
            onThrow={cycle}
          />
        ))}
      </div>

      <p className="text-center label-caps text-[10.5px] text-muted-2 mt-5">{t("hint")}</p>

      <div className="flex items-center justify-center gap-1.5 mt-3">
        {products.map((p, i) => (
          <span
            key={p.slug}
            className={`h-1 rounded-full transition-all duration-300 ${
              i === activeIndex ? "w-5 bg-accent" : "w-1 bg-border-strong"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
