import { Search, ShoppingCart, MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";

export async function HowItWorks() {
  const t = await getTranslations("howItWorks");
  const steps = [
    { icon: Search, title: t("step1Title"), desc: t("step1Desc") },
    { icon: ShoppingCart, title: t("step2Title"), desc: t("step2Desc") },
    { icon: MessageCircle, title: t("step3Title"), desc: t("step3Desc") },
  ];

  return (
    <section className="relative overflow-hidden bg-surface/40 border-y border-border">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
        <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-center mb-14">
          {t("title")}
        </h2>
        <div className="grid sm:grid-cols-3 gap-10 sm:gap-6">
          {steps.map(({ icon: Icon, title, desc }, i) => (
            <div key={title} className="relative flex flex-col items-center text-center gap-3">
              <div className="relative flex items-center justify-center size-16 rounded-full border border-accent/40 bg-background">
                <Icon className="size-7 text-accent" strokeWidth={1.5} />
                <span className="absolute -top-2 -end-2 flex items-center justify-center size-6 rounded-full bg-accent text-accent-foreground text-xs font-black">
                  {i + 1}
                </span>
              </div>
              <div className="font-bold">{title}</div>
              <div className="text-sm text-muted max-w-[220px] text-balance">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
