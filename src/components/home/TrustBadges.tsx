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
    <section className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 sm:px-10 py-10 grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border">
        {items.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex items-center gap-4 py-5 sm:py-0 sm:px-8 first:ps-0">
            <Icon className="size-5 text-accent shrink-0" strokeWidth={1.25} />
            <div>
              <div className="font-display font-semibold text-sm">{title}</div>
              <div className="text-xs text-muted mt-0.5">{desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
