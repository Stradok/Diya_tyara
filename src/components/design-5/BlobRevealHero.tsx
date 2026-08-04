"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useCart } from "@/lib/cart-context";
import { InteractiveWavesBackground } from "./InteractiveWavesBackground";

const CHAIN_LERP = [0.25, 0.18, 0.14, 0.1];
const CHAIN_RADIUS = [130, 95, 68, 42];
const CHAIN_FEATHER = [50, 45, 38, 30];
const INVERT_RADIUS = 90;

const SOCIALS = [
  { label: "Instagram", glyph: "IG" },
  { label: "X", glyph: "X" },
  { label: "YouTube", glyph: "YT" },
  { label: "LinkedIn", glyph: "in" },
];

export function BlobRevealHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const maskLayerRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);
  const t = useTranslations("portal");
  const tNav = useTranslations("nav");
  const { count } = useCart();

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const section = sectionRef.current;
    if (!section) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const chain = CHAIN_LERP.map(() => ({ x: target.x, y: target.y }));
    let raf: number;

    function onMove(e: MouseEvent) {
      const rect = section!.getBoundingClientRect();
      target.x = e.clientX - rect.left;
      target.y = e.clientY - rect.top;
    }

    function invertZone(el: HTMLElement | null, headX: number, headY: number) {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const sectionRect = section!.getBoundingClientRect();
      const cx = rect.left - sectionRect.left + rect.width / 2;
      const cy = rect.top - sectionRect.top + rect.height / 2;
      const dist = Math.hypot(cx - headX, cy - headY);
      el.classList.toggle("is-inverted", dist < INVERT_RADIUS + Math.max(rect.width, rect.height) / 2);
    }

    function tick() {
      let prevX = target.x;
      let prevY = target.y;
      chain.forEach((p, i) => {
        p.x += (prevX - p.x) * CHAIN_LERP[i];
        p.y += (prevY - p.y) * CHAIN_LERP[i];
        prevX = p.x;
        prevY = p.y;
      });

      const maskLayers = chain
        .map((p, i) => `radial-gradient(circle at ${p.x}px ${p.y}px, black 0, black ${CHAIN_RADIUS[i]}px, transparent ${CHAIN_RADIUS[i] + CHAIN_FEATHER[i]}px)`)
        .join(", ");
      if (maskLayerRef.current) {
        maskLayerRef.current.style.maskImage = maskLayers;
        maskLayerRef.current.style.webkitMaskImage = maskLayers;
        maskLayerRef.current.style.maskComposite = "add";
        (maskLayerRef.current.style as unknown as Record<string, string>).webkitMaskComposite = "source-over";
      }

      const [headX, headY] = [chain[0].x, chain[0].y];
      invertZone(nameRef.current, headX, headY);
      invertZone(navRef.current, headX, headY);
      invertZone(socialsRef.current, headX, headY);

      const parallaxX = (headX - window.innerWidth / 2) * -0.015;
      const parallaxY = (headY - window.innerHeight / 2) * -0.015;
      for (const el of [nameRef.current, navRef.current, socialsRef.current]) {
        if (el) el.style.transform = `translate3d(${parallaxX}px, ${parallaxY}px, 0)`;
      }

      raf = requestAnimationFrame(tick);
    }

    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative h-dvh min-h-[560px] w-full overflow-hidden bg-white">
      <div className="absolute inset-0">
        <Image src="/images/hero-land-cruiser.png" alt="" fill priority className="object-cover" />
      </div>

      <div ref={maskLayerRef} className="absolute inset-0" style={{ willChange: "mask-image" }}>
        <Image src="/images/hero-alt.jpg" alt="" fill className="object-cover" />
      </div>

      <InteractiveWavesBackground
        lineColor="rgba(255,255,255,0.35)"
        waveSpeedX={0.015}
        waveSpeedY={0.008}
        waveAmpX={24}
        waveAmpY={12}
        friction={0.92}
        tension={0.006}
        maxCursorMove={80}
        xGap={14}
        yGap={40}
        className="opacity-70 mix-blend-overlay"
      />

      <div ref={nameRef} className="d5-invertible absolute top-6 start-6 md:top-10 md:start-10">
        <div className="text-[15vw] sm:text-[44px] leading-[0.95] font-medium" style={{ fontFamily: "var(--font-d5-serif)" }}>
          {t("wordmarkStart")}
        </div>
        <div className="text-[15vw] sm:text-[44px] leading-[0.95] font-medium" style={{ fontFamily: "var(--font-d5-serif)" }}>
          {t("wordmarkEnd")}
        </div>
      </div>

      <div ref={navRef} className="d5-invertible absolute top-6 end-6 md:top-10 md:end-10 flex items-center gap-6 text-sm tracking-[0.05em] uppercase">
        <Link href="/design-5/categories" className="hover:opacity-60">{tNav("allCategories")}</Link>
        <Link href="/design-5/search" className="hover:opacity-60">{tNav("search")}</Link>
        <Link href="/design-5/cart" className="hover:opacity-60">
          {tNav("cart")}
          {count > 0 ? ` (${count})` : ""}
        </Link>
      </div>

      <div ref={socialsRef} className="d5-invertible absolute bottom-6 end-6 md:bottom-10 md:end-10 flex items-center gap-3">
        {SOCIALS.map((s) => (
          <a
            key={s.label}
            href="#"
            aria-label={s.label}
            className="size-9 rounded-full flex items-center justify-center text-[10px] font-bold"
            style={{ backgroundColor: "currentColor" }}
          >
            <span className="mix-blend-difference text-white">{s.glyph}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
