"use client";

import { MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function WhatsAppFloatingButton() {
  const t = useTranslations("whatsapp");

  return (
    <a
      href={buildWhatsAppLink(t("greeting"))}
      target="_blank"
      rel="noopener noreferrer"
      // Fixed to the physical left corner regardless of language direction —
      // matches the reference site's convention for persistent chat widgets
      className="fixed bottom-5 left-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] text-black font-bold ps-4 pe-5 py-3 text-sm shadow-lg shadow-black/40 hover:brightness-105 active:scale-95 transition-all"
    >
      <MessageCircle className="size-5" />
      {t("cta")}
    </a>
  );
}
