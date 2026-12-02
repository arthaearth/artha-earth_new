import { spiralPoints } from "./Spiral";

const COUNT = 520;

// детермінований «випадковий» розкид: однаковий на сервері й у браузері, без Math.random
const rand = (i: number, salt: number) => {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

/** Спіраль з логотипа, розсипана золотими крупинками, як золотий пил на сайті. Колір бере з `currentColor`. */
export function SpiralDust({ className }: { className?: string }) {
  const pts = spiralPoints(COUNT);
  return (
    <svg className={className} viewBox="-0.655 -1.195 24 24" aria-hidden="true" fill="currentColor">
      {pts.map(([x, y], i) => {
        const jitter = 0.1 + (i / COUNT) * 0.45; // до краю розсип ширший
        const dx = (rand(i, 1) - 0.5) * 2 * jitter;
        const dy = (rand(i, 2) - 0.5) * 2 * jitter;
        const r = 0.04 + rand(i, 3) * 0.16;
        const o = 0.25 + rand(i, 4) * 0.75;
        return <circle key={i} cx={(x + dx).toFixed(2)} cy={(y + dy).toFixed(2)} r={r.toFixed(2)} opacity={o.toFixed(2)} />;
      })}
    </svg>
  );
}
