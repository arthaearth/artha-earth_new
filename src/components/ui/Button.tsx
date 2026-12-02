import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "solid" | "outline";
type Size = "md" | "sm";

type Common = {
  variant?: Variant;
  size?: Size;
  /** Стрілка після підпису. */
  withArrow?: boolean;
  /** Кольори для бежевого фону. */
  onPaper?: boolean;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
};

type AsButton = Common & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof Common>;
type AsLink = Common & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof Common>;
export type ButtonProps = AsButton | AsLink;

const base =
  "inline-flex items-center justify-center rounded-control transition max-sm:max-w-full max-sm:text-center sm:whitespace-nowrap " +
  "focus-visible:outline-2 focus-visible:outline-offset-4 " +
  "disabled:cursor-not-allowed disabled:opacity-45 aria-disabled:cursor-not-allowed aria-disabled:opacity-45 " +
  "disabled:pointer-events-none aria-disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  solid:
    "gap-4 bg-accent font-semibold text-ink-on-accent shadow-glow sm:gap-7 " +
    "hover:shadow-glow-strong hover:brightness-110",
  // межа порожньої кнопки — ink-muted (≥ 3:1), не line
  outline:
    "border-2 border-ink-muted font-medium text-accent-soft hover:bg-accent/10 hover:border-ink-soft",
};

const sizes: Record<Size, string> = {
  md: "min-h-control px-5 py-2 text-button sm:px-6 sm:py-0",
  sm: "min-h-touch px-4.5 py-3 text-button-sm",
};

function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M3.75 9H13.5M10.5 5.25L14.25 9L10.5 12.75" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function Button(props: ButtonProps) {
  const { variant = "solid", size = "md", withArrow, onPaper, disabled, className, children, ...rest } = props;
  const paperVariants: Record<Variant, string> = {
    // як головна кнопка першого екрана (золото, свічення), плюс темна рамка: заливка золота на бежевому має лише ~2.4:1, рамка дає ≥ 3:1
    solid: "gap-4 border-2 border-accent-deep bg-accent font-semibold text-ink-on-accent shadow-glow hover:shadow-glow-strong hover:brightness-110 sm:gap-7",
    outline: "border-2 border-ink-on-paper-muted font-medium text-ink-on-paper hover:border-ink-on-paper hover:bg-ink-on-paper/5",
  };
  const cls = [base, onPaper ? "focus-visible:outline-accent-deep" : "focus-visible:outline-accent-soft", onPaper ? paperVariants[variant] : variants[variant], sizes[size], size === "sm" && variant === "outline" && !onPaper ? "bg-canvas-deep/60 font-semibold text-ink" : "", className]
    .filter(Boolean)
    .join(" ");
  const content = (
    <>
      {children}
      {withArrow && <Arrow />}
    </>
  );

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchor } = rest as Omit<AsLink, keyof Common>;
    return (
      <a
        {...anchor}
        href={disabled ? undefined : href}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : anchor.tabIndex}
        className={cls}
      >
        {content}
      </a>
    );
  }
  const { type = "button", ...button } = rest as Omit<AsButton, keyof Common>;
  return (
    <button {...button} type={type} disabled={disabled} className={cls}>
      {content}
    </button>
  );
}
