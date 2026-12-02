// Силует хвойного лісу: ряд сосен різної висоти. Колір задає `currentColor`.
const TREES: [number, number][] = [
  [20, 70], [58, 100], [92, 62], [128, 88], [170, 112], [210, 66], [244, 94], [286, 74],
  [326, 108], [364, 60], [402, 90], [446, 118], [486, 72], [524, 98], [560, 64], [600, 86],
  [640, 114], [682, 68], [720, 96], [760, 76], [802, 110], [842, 62], [880, 92], [922, 120],
  [962, 70], [1000, 100], [1040, 66], [1080, 90], [1120, 112], [1160, 72],
];

function pine(x: number, h: number) {
  const base = 120;
  const tiers = 4;
  let d = "";
  for (let i = 0; i < tiers; i++) {
    const top = base - h + (h / tiers) * i * 0.78;
    const bottom = base - h + (h / tiers) * (i + 1.35);
    const w = (14 + i * 7) * (h / 100);
    d += `M${x} ${top.toFixed(1)}L${(x + w).toFixed(1)} ${bottom.toFixed(1)}L${(x - w).toFixed(1)} ${bottom.toFixed(1)}Z`;
  }
  return d + `M${x - 2} ${base}V${base - 12}H${x + 2}V${base}Z`;
}

const PATH = TREES.map(([x, h]) => pine(x, h)).join("") + "M0 120V108H1200V120Z";

export function PineLine({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 120"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d={PATH} />
    </svg>
  );
}
