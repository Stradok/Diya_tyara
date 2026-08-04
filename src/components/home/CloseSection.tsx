import { getTranslations } from "next-intl/server";
import { MessageCircle } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export async function CloseSection() {
  const [t, tw, tp] = await Promise.all([
    getTranslations("close"),
    getTranslations("whatsapp"),
    getTranslations("portal"),
  ]);

  return (
    <section className="border-t border-border overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 sm:px-10 py-20 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
        <div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.02em] max-w-md">
            {t("headline")}
          </h2>
          <p className="text-muted text-sm mt-3 max-w-sm">{t("fineprint")}</p>
        </div>

        <div className="flex items-center gap-6 shrink-0">
          <Link
            href="/categories"
            className="label-caps text-[10.5px] text-foreground/80 hover:text-accent transition-colors"
          >
            {t("browse")}
          </Link>
          <a
            href={buildWhatsAppLink(tw("greeting"))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-accent text-accent-foreground label-caps text-[10.5px] px-6 py-3 hover:brightness-110 transition-all"
          >
            <MessageCircle className="size-3.5" />
            {t("cta")}
          </a>
        </div>
      </div>

      <div className="border-t border-border" />

      <div className="translate-y-[18%] sm:translate-y-[22%] overflow-hidden select-none pointer-events-none">
        <span className="block text-center font-display font-extrabold tracking-[-0.02em] text-[18vw] leading-none whitespace-nowrap text-foreground/10">
          {tp("wordmarkStart")}{tp("wordmarkEnd")}
        </span>
      </div>
    </section>
  );
}
