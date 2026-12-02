import type { AnchorHTMLAttributes } from "react";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  label: string;
  /** Без href це заглушка: посилання ще не додано. */
  href?: string;
  /** Основний канал зв'язку виглядає яскравіше. */
  primary?: boolean;
};

const base = "inline-flex min-h-control items-center rounded-control border-2 px-6 text-button transition";

export function ContactLink({ label, href, primary, className, ...rest }: Props) {
  if (!href) {
    return (
      <span className={[base, "cursor-not-allowed border-ink-muted/60 text-ink-muted", className].filter(Boolean).join(" ")}>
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
        "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft",
        primary
          ? "border-ink-muted font-medium text-accent-soft hover:border-ink-soft hover:bg-accent/10"
          : "border-ink-muted/70 text-ink-soft hover:border-ink-soft hover:text-ink",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {label}
    </a>
  );
}
