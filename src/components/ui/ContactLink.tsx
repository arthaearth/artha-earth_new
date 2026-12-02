import type { AnchorHTMLAttributes } from "react";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  label: string;
  /** Без href це заглушка: посилання ще не додано. */
  href?: string;
  /** Основний канал зв'язку виглядає яскравіше. */
  primary?: boolean;
  /** Кольори для бежевого фону. */
  onPaper?: boolean;
};

const base = "inline-flex min-h-control items-center rounded-control border-2 px-6 text-button transition";

export function ContactLink({ label, href, primary, onPaper, className, ...rest }: Props) {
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
            ? "border-ink-muted font-medium text-accent-soft hover:border-ink-soft hover:bg-accent/10 focus-visible:outline-accent-soft"
            : "border-ink-muted/70 text-ink-soft hover:border-ink-soft hover:text-ink focus-visible:outline-accent-soft",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {label}
    </a>
  );
}
