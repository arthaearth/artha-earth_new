import type { AnchorHTMLAttributes } from "react";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  label: string;
  /** Без href це заглушка: посилання ще не додано. */
  href?: string;
  /** Основний канал зв'язку виглядає яскравіше. */
  primary?: boolean;
  /** Кольори для бежевого фону. */
  onPaper?: boolean;
  /** Ніжний вигляд: без рамки, маленька іконка й підпис (для приміток поруч із формою). */
  icon?: "telegram" | "whatsapp";
};

const ICONS = {
  telegram: <path d="M21 3L3 10.5l6 2.2L11.5 20l2.7-4.6L19 18.5 21 3zM9 12.7L21 3" />,
  whatsapp: <path d="M4 20l1.2-4A8 8 0 1 1 8 18.8L4 20z" />,
};

const base = "inline-flex min-h-control items-center rounded-control border-2 px-6 text-button transition";

export function ContactLink({ label, href, primary, onPaper, icon, className, ...rest }: Props) {
  if (icon) {
    const glyph = (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
        {ICONS[icon]}
      </svg>
    );
    const soft = "inline-flex min-h-control items-center gap-2 text-body-sm";
    if (!href) {
      return (
        <span className={[soft, "text-ink-on-paper-muted", className].filter(Boolean).join(" ")}>
          {glyph}
          {label}
        </span>
      );
    }
    return (
      <a
        href={href}
        {...rest}
        className={[soft, "text-ink-on-paper-soft underline-offset-4 transition hover:text-ink-on-paper hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-deep", className].filter(Boolean).join(" ")}
      >
        {glyph}
        {label}
      </a>
    );
  }
  if (!href) {
    return (
      <span className={[base, onPaper ? "cursor-not-allowed border-ink-on-paper-muted/60 text-ink-on-paper-muted" : "cursor-not-allowed border-ink-muted/60 text-ink-muted", className].filter(Boolean).join(" ")}>
        {label}
      </span>
    );
  }
  return (
    <a
      href={href}
      {...rest}
      className={[
        base,
        "focus-visible:outline-2 focus-visible:outline-offset-4",
        onPaper
          ? "border-ink-on-paper-muted text-ink-on-paper hover:bg-ink-on-paper/5 focus-visible:outline-accent-deep"
          : primary
            ? "button-dark border-ink-muted font-medium text-accent-soft shadow-button-dark hover:border-ink-soft hover:brightness-125 active:shadow-button-pressed active:brightness-95 focus-visible:outline-accent-soft"
            : "button-dark border-ink-muted/70 text-ink-soft shadow-button-dark hover:border-ink-soft hover:text-ink hover:brightness-125 active:shadow-button-pressed active:brightness-95 focus-visible:outline-accent-soft",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {label}
    </a>
  );
}
