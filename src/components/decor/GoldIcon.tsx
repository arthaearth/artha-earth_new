/** Золоті лінійні піктограми напрямів. Обʼєм: тінь під лінією, золотий градієнт і світла кромка зверху. */
export type GoldIconName = "compass" | "moon" | "home" | "leaf" | "sun" | "pen";

const SHAPES: Record<GoldIconName, string[]> = {
  compass: ["M16 5a11 11 0 1 0 0 22 11 11 0 0 0 0-22Z", "M21 11l-2.6 7.4L11 21l2.6-7.4L21 11Z", "M16 15.2a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6Z"],
  moon: ["M22.5 22A10 10 0 0 1 12 6.2 10 10 0 1 0 22.5 22Z"],
  home: ["M4.5 15.5 16 5.5l11.5 10", "M7.5 13.5V26h17V13.5", "M13 26v-7.5h6V26"],
  leaf: ["M7 25C7 14 13 7 25 7c0 12-6 18-16 18Z", "M7 25 17 15"],
  pen: ["M5 27l1.5-6L21 6.5a2.8 2.8 0 0 1 4 4L10.5 25 5 27Z", "M18.5 9l4.5 4.5"],
  sun: ["M16 11a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z", "M16 3.5v3M16 25.5v3M3.5 16h3M25.5 16h3M7.2 7.2l2.1 2.1M22.7 22.7l2.1 2.1M7.2 24.8l2.1-2.1M22.7 9.3l2.1-2.1"],
};

/** Один раз на сторінку: спільний золотий градієнт для всіх піктограм. */
export function GoldIconDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" className="absolute">
      <defs>
        <linearGradient id="gold-icon-stroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: "var(--color-line-glow)" }} />
          <stop offset="0.5" style={{ stopColor: "var(--color-line)" }} />
          <stop offset="1" style={{ stopColor: "var(--color-line-deep)" }} />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function GoldIcon({ name, className }: { name: GoldIconName; className?: string }) {
  const paths = SHAPES[name];
  const common = { fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={["drop-shadow-gold-icon", className].filter(Boolean).join(" ")}>
      <g transform="translate(0.9 1.3)" stroke="var(--color-canvas-deep)" strokeWidth="2.2" opacity="0.55" {...common}>
        {paths.map((d) => <path key={d} d={d} />)}
      </g>
      <g stroke="url(#gold-icon-stroke)" strokeWidth="1.9" {...common}>
        {paths.map((d) => <path key={d} d={d} />)}
      </g>
      <g transform="translate(-0.35 -0.45)" stroke="var(--color-light)" strokeWidth="0.55" opacity="0.7" {...common}>
        {paths.map((d) => <path key={d} d={d} />)}
      </g>
    </svg>
  );
}
