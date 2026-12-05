import { Spiral } from "../decor/Spiral";

/** Логотип: ARTHA ⟲ EARTH, спіраль замінює «&». Об'ємний: золоте тиснення літер, світла кромка й тінь. */
export function Logo({ href = "#top", className }: { href?: string; className?: string }) {
  return (
    <a
      href={href}
      className={[
        "flex w-fit flex-col text-accent-soft logo-emboss transition hover:brightness-125",
        "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span className="flex items-center gap-2 whitespace-nowrap font-display text-logo font-medium">
        <span className="logo-gold-text -mr-0.5">ARTHA</span>
        <span className="sr-only">&amp;</span>
        <Spiral className="-mr-px size-5 shrink-0 text-accent-bright" />
        <span className="logo-gold-text">EARTH</span>
      </span>
      <span className="logo-gold-text mt-0.75 text-logo-tag font-medium">VEDIC KNOWLEDGE</span>
    </a>
  );
}
