/** Значення токенів руху з `@theme` (`globals.css`): так довжини й відстані живуть в одному місці, а не в коді анімацій. */
const css = () => getComputedStyle(document.documentElement);

/** Час токена в секундах («1400ms» або «1.4s»). */
export function tokenSeconds(name: string): number {
  const v = css().getPropertyValue(name).trim();
  const n = Number.parseFloat(v);
  if (Number.isNaN(n)) return 0;
  return v.endsWith("ms") ? n / 1000 : n;
}

/** Відстань токена в пікселях («1.25rem» або «20px»). */
export function tokenPixels(name: string): number {
  const v = css().getPropertyValue(name).trim();
  const n = Number.parseFloat(v);
  if (Number.isNaN(n)) return 0;
  return v.endsWith("rem") ? n * Number.parseFloat(css().fontSize) : n;
}

/** Крива токена («cubic-bezier(…)») у вигляді чотирьох чисел для CustomEase. */
export function tokenBezier(name: string): string {
  const nums = css().getPropertyValue(name).match(/-?\d*\.?\d+/g);
  return nums && nums.length === 4 ? nums.join(",") : "0.22,0.8,0.26,1";
}

/** Число з токена без одиниць («6%» дає 6). */
export function tokenNumber(name: string): number {
  const n = Number.parseFloat(css().getPropertyValue(name));
  return Number.isNaN(n) ? 0 : n;
}
