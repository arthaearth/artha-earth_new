const FILL = { paper: "text-paper", canvas: "text-canvas" } as const;

// Гребінь хвилі: початкова форма й дві сусідні, між ними хвиля неспішно дрейфує (від 1024 px).
// Усі три мають однакову будову (M C S), інакше форма не перетікає.
const CREST = "M0 26C220 2 470 4 720 20S1210 38 1440 12";
const CREST_DRIFT = ["M0 26C220 2 470 4 720 20S1210 38 1440 12", "M0 22C240 10 470 -2 720 24S1210 28 1440 18", "M0 26C220 2 470 4 720 20S1210 38 1440 12"];
const DRIFT = { dur: "22s", repeatCount: "indefinite", calcMode: "spline", keyTimes: "0;0.5;1", keySplines: "0.45 0.05 0.55 0.95;0.45 0.05 0.55 0.95" } as const;

const SVG = "pointer-events-none absolute inset-x-0 bottom-0 z-10 h-6 w-full md:h-10";

/** Перехід між секціями: хвиляста золота межа наприкінці секції, залита кольором наступної (`to`). Від 1024 px (без «менше руху») хвиля ледь дрейфує. */
export function SectionEdge({ to }: { to: keyof typeof FILL }) {
  return (
    <>
      <svg aria-hidden="true" focusable="false" viewBox="0 0 1440 40" preserveAspectRatio="none" className={`${SVG} lg:hidden motion-reduce:block`}>
        <path d={`${CREST}V40H0Z`} className={FILL[to]} fill="currentColor" />
        <path d={CREST} fill="none" className="text-line" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <svg aria-hidden="true" focusable="false" viewBox="0 0 1440 40" preserveAspectRatio="none" className={`${SVG} hidden lg:block motion-reduce:hidden`}>
        <path d={`${CREST}V40H0Z`} className={FILL[to]} fill="currentColor">
          <animate attributeName="d" values={CREST_DRIFT.map((d) => `${d}V40H0Z`).join(";")} {...DRIFT} />
        </path>
        <path d={CREST} fill="none" className="text-line" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
          <animate attributeName="d" values={CREST_DRIFT.join(";")} {...DRIFT} />
        </path>
      </svg>
    </>
  );
}
