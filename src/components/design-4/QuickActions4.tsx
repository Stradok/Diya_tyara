"use client";

import { useState } from "react";
import { PackageSearch, Sparkles, Flame, MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const ACTIONS = [
  { key: "track", icon: PackageSearch, label: "Track order", href: "/design-4/cart" },
  { key: "new", icon: Sparkles, label: "New arrivals", href: "/design-4/categories" },
  { key: "best", icon: Flame, label: "Best sellers", href: "/design-4/search" },
  { key: "chat", icon: MessageCircle, label: "Chat with us", href: null },
] as const;

export function QuickActions4() {
  const [pressed, setPressed] = useState<string>("best");
  const tw = useTranslations("whatsapp");

  return (
    <div className="grid grid-cols-4 gap-3">
      {ACTIONS.map((a) => {
        const active = a.key === pressed;
        const Icon = a.icon;
        const content = (
          <>
            <div className="d4-push-edge rounded-2xl absolute inset-0" />
            <div className={`d4-push-front rounded-2xl relative flex flex-col items-center justify-center gap-1.5 h-full px-1 ${active ? "is-active" : ""}`}>
              <Icon className="size-5" strokeWidth={2} style={{ color: active ? "var(--d4-amber-deep)" : "var(--d4-ink)" }} />
              <span className="text-[10px] font-bold text-center leading-tight">{a.label}</span>
            </div>
          </>
        );

        const className = "relative h-20 rounded-2xl";
        if (a.href) {
          return (
            <Link key={a.key} href={a.href} onClick={() => setPressed(a.key)} className={className}>
              {content}
            </Link>
          );
        }
        return (
          <a
            key={a.key}
            href={buildWhatsAppLink(tw("greeting"))}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setPressed(a.key)}
            className={className}
          >
            {content}
          </a>
        );
      })}
    </div>
  );
}
