import { Link } from "@/i18n/navigation";

export function DesignComingSoon({ label, hint }: { label: string; hint: string }) {
  return (
    <main className="flex-1 min-h-dvh flex flex-col items-center justify-center gap-4 px-6 text-center bg-background text-foreground">
      <span className="label-caps text-[10.5px] text-muted-2">{label}</span>
      <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.02em]">{hint}</h1>
      <p className="text-muted max-w-sm">This theme is still being built — use the design switcher to preview what's ready now.</p>
      <Link href="/" className="mt-4 inline-flex items-center justify-center rounded-full bg-accent text-accent-foreground font-bold px-6 py-3 text-sm hover:brightness-110 transition-all">
        Back to original site
      </Link>
    </main>
  );
}
