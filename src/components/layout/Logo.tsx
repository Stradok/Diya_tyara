import { Link } from "@/i18n/navigation";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
      <span className="relative flex items-center justify-center size-10 rounded-xl border border-accent/40 bg-surface transition-colors group-hover:border-accent">
        <span className="text-accent font-black text-lg tracking-tighter">AP</span>
        <span className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/5" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-black text-base tracking-tight">AutoParts</span>
        <span className="text-[10px] text-muted tracking-[0.2em] uppercase">Toyota Genuine</span>
      </span>
    </Link>
  );
}
