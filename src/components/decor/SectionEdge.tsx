const FILL = { paper: "text-paper", canvas: "text-canvas" } as const;

const CREST = "M0 26C220 2 470 4 720 20S1210 38 1440 12";

/**
 * Перехід між секціями: хвиляста золота межа, залита кольором сусідньої секції (`to`).
 * place="bottom": наприкінці секції, колір наступної; place="top": на початку секції, колір попередньої.
 */
export function SectionEdge({ to, place = "bottom" }: { to: keyof typeof FILL; place?: "top" | "bottom" }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 1440 40" preserveAspectRatio="none" className={["pointer-events-none absolute inset-x-0 z-10 h-6 w-full md:h-10", place === "top" ? "top-0 rotate-180" : "bottom-0"].join(" ")}>
      <path d={`${CREST}V40H0Z`} className={FILL[to]} fill="currentColor" />
      <path d={CREST} fill="none" className="text-line" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
