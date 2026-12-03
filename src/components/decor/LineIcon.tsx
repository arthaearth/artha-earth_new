const PATHS = {
  target: (
    <>
      <circle cx="12" cy="12" r="6.5" />
      <circle cx="12" cy="12" r="1.5" />
      <path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4" />
    </>
  ),
  leaf: <path d="M5 19C5 9 11 5 20 4c0 9-4 15-13 15M5 19c3-5 6-8 10-10" />,
  eye: (
    <>
      <path d="M2.5 12S6.5 5.5 12 5.5 21.5 12 21.5 12 17.5 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
} as const;

export type LineIconName = keyof typeof PATHS;

/** Тонка контурна піктограма для підписів кроків; колір задає `className` (currentColor). */
export function LineIcon({ name, className }: { name: LineIconName; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      {PATHS[name]}
    </svg>
  );
}
