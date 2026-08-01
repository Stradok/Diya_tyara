import { Headset, Truck, ShieldCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";

export async function TrustBadges() {
  const t = await getTranslations("trust");
  const items = [
    { icon: Headset, title: t("customerService"), desc: t("customerServiceDesc") },
    { icon: Truck, title: t("fastDelivery"), desc: t("fastDeliveryDesc") },
    { icon: ShieldCheck, title: t("quality"), desc: t("qualityDesc") },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-6">
      <div className="grid sm:grid-cols-3 gap-4">
        {items.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="flex flex-col items-center text-center gap-3 rounded-2xl border border-border bg-surface p-7"
          >
            <div className="flex items-center justify-center size-12 rounded-full bg-surface-2 text-accent">
              <Icon className="size-6" strokeWidth={1.5} />
            </div>
            <div className="font-bold text-sm">{title}</div>
            <div className="text-xs text-muted text-balance">{desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
