"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";

export function FAQAccordion() {
  const t = useTranslations("faq");
  const [open, setOpen] = useState<number | null>(0);
  const items = [1, 2, 3, 4].map((n) => ({
    q: t(`q${n}` as "q1"),
    a: t(`a${n}` as "a1"),
  }));

  return (
    <section className="mx-auto max-w-3xl px-4 sm:px-6 py-16 sm:py-24">
      <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-center mb-10">
        {t("title")}
      </h2>
      <div className="flex flex-col gap-3">
        {items.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={i} className="rounded-xl border border-border bg-surface overflow-hidden">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-start"
              >
                <span className="font-semibold text-sm">{item.q}</span>
                <ChevronDown
                  className={`size-4 text-muted shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-4 text-sm text-muted">{item.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
