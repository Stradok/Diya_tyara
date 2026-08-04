"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";

export function FAQ5() {
  const t = useTranslations("faq");
  const [open, setOpen] = useState<number | null>(0);
  const items = [1, 2, 3, 4].map((n) => ({ q: t(`q${n}` as "q1"), a: t(`a${n}` as "a1") }));

  return (
    <section className="border-t border-black/10">
      <div className="mx-auto max-w-3xl px-6 py-20">
        <h2 className="text-3xl sm:text-4xl mb-10" style={{ fontFamily: "var(--font-d5-serif)" }}>{t("title")}</h2>
        <div className="border-t border-black/10">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border-b border-black/10">
                <button type="button" onClick={() => setOpen(isOpen ? null : i)} className="w-full flex items-center justify-between gap-4 py-5 text-start">
                  <span className="text-sm sm:text-base">{item.q}</span>
                  <ChevronDown className={`size-4 text-black/40 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} strokeWidth={1.5} />
                </button>
                <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <p className="pb-5 text-sm text-black/50 max-w-lg">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
