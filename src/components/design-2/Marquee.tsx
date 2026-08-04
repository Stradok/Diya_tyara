import { Car } from "lucide-react";
import { Link } from "@/i18n/navigation";

const RADII = [
  "rounded-[40px] rounded-tl-[100px]",
  "rounded-[40px] rounded-tr-[100px] rounded-bl-[40px]",
  "rounded-[40px]",
] as const;

export function Marquee({
  items,
}: {
  items: { slug: string; name: string; count: number }[];
}) {
  const track = [...items, ...items];

  return (
    <div className="w-full overflow-hidden py-2">
      <div className="d2-marquee-track flex gap-5 w-max" style={{ animation: "d2-marquee 30s linear infinite" }}>
        {track.map((item, i) => (
          <Link
            key={`${item.slug}-${i}`}
            href={`/design-2/category/${item.slug}`}
            className={`group relative shrink-0 w-[220px] aspect-5/7 overflow-hidden ${RADII[i % 3]}`}
          >
            <div
              className="absolute inset-0 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 flex items-center justify-center"
              style={{
                background: `linear-gradient(150deg, hsl(${(i * 37) % 360} 55% 30%), hsl(${(i * 37 + 40) % 360} 45% 14%))`,
              }}
            >
              <Car className="size-16 text-white/70" strokeWidth={1} />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-4">
              <div className="text-white font-semibold text-lg leading-tight tracking-[-0.02em]">{item.name}</div>
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/60 mt-1">
                {item.count} parts
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
