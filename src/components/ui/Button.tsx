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
  "group/button inline-flex items-center justify-center rounded-control max-w-full text-center md:max-w-none md:whitespace-nowrap " +
  // стани плавні й короткі (200 мс): наведення піднімає на 1 px, натискання «вдавлює»; рух лише без «менше руху»
  "transition duration-200 ease-out motion-reduce:transition-none " +
  "motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 motion-safe:active:scale-98 " +
  "outline-2 outline-offset-4 outline-transparent " +
  "disabled:cursor-not-allowed disabled:opacity-45 aria-disabled:cursor-not-allowed aria-disabled:opacity-45 " +
  "disabled:pointer-events-none aria-disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  solid:
    "button-gold font-semibold text-ink-on-accent shadow-button-gold " +
    "hover:shadow-button-gold-hover hover:brightness-110 active:shadow-button-pressed active:brightness-95",
  // межа порожньої кнопки — ink-muted (≥ 3:1), не line
  outline:
    "button-dark border-2 border-ink-muted font-medium text-accent-soft shadow-button-dark " +
    "hover:border-ink-soft hover:brightness-125 active:shadow-button-pressed active:brightness-95",
};

const sizes: Record<Size, string> = {
  md: "min-h-control px-5 py-2 text-button md:px-6 md:py-0",
  sm: "min-h-touch px-4.5 py-3 text-button-sm",
};
// зі стрілкою: підпис центрується між лівим краєм і стрілкою (правий відступ = лівий + місце під стрілку)
const sizesArrow: Record<Size, string> = {
  md: "relative min-h-control pl-5 pr-13.5 py-2 text-button md:pl-6 md:pr-15.5 md:py-0",
  sm: "relative min-h-touch pl-4.5 pr-12.5 py-3 text-button-sm",
};
const arrowPos: Record<Size, string> = {
  md: "right-4 md:right-5",
  sm: "right-3.5",
};

function Arrow({ className }: { className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" className={className}>
      <path d="M3.75 9H13.5M10.5 5.25L14.25 9L10.5 12.75" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function Button(props: ButtonProps) {
  const { variant = "solid", size = "md", withArrow, onPaper, disabled, className, children, ...rest } = props;
  const paperVariants: Record<Variant, string> = {
    // як у «Мій підхід»: 2px рамка, що світлішає, і мʼяка зміна заливки за ті самі 150 мс
    solid: "button-dark border-2 border-canvas font-semibold text-ink shadow-button-paper hover:border-accent-deep hover:brightness-125 active:shadow-button-pressed active:brightness-95",
    outline: "border-2 border-ink-on-paper-muted font-medium text-ink-on-paper hover:border-ink-on-paper hover:bg-ink-on-paper/5",
  };
  const cls = [base, onPaper ? "focus-visible:outline-accent-deep" : "focus-visible:outline-accent-soft", onPaper ? paperVariants[variant] : variants[variant], (withArrow ? sizesArrow : sizes)[size], size === "sm" && variant === "outline" && !onPaper ? "font-semibold text-ink" : "", className]
    .filter(Boolean)
    .join(" ");
  const content = (
    <>
      {children}
      {withArrow && <Arrow className={`absolute top-1/2 -translate-y-1/2 transition-transform duration-200 ease-out motion-reduce:transition-none motion-safe:group-hover/button:translate-x-1 motion-safe:group-focus-visible/button:translate-x-1 ${arrowPos[size]}`} />}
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
