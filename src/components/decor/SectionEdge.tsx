const FILL = { paper: "text-paper", canvas: "text-canvas" } as const;

const CREST = "M0 26C220 2 470 4 720 20S1210 38 1440 12";

/** Перехід між секціями: хвиляста золота межа наприкінці секції, залита кольором наступної (`to`). */
export function SectionEdge({ to }: { to: keyof typeof FILL }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 1440 40" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-6 w-full md:h-10">
      <path d={`${CREST}V40H0Z`} className={FILL[to]} fill="currentColor" />
      <path d={CREST} fill="none" className="text-line" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
