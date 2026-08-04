import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/layout/Reveal";

export async function ServiceTable() {
  const t = await getTranslations("service");
  const rows = t.raw("rows") as { k: string; v: string }[];

  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 sm:px-10 py-20">
        <div className="mb-10">
          <span className="label-caps text-[10.5px] text-muted-2">{t("label")}</span>
          <h2 className="mt-4 font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em]">
            {t("headline")}
          </h2>
        </div>

        <div className="border-t border-border">
          {rows.map((row, i) => (
            <Reveal key={row.k} delay={i * 60}>
              <div className="grid grid-cols-2 gap-2 py-4 sm:py-5 border-b border-border">
                <span className="font-display font-medium text-sm sm:text-base">{row.k}</span>
                <span className="text-muted text-sm sm:text-base text-end">{row.v}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
