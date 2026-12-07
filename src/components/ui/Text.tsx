import type { ElementType, HTMLAttributes } from "react";

/** size: розмір і гарнітура; dark: кольори на темному фоні (великі заголовки display, heading, title з обʼємним ефектом `heading-emboss`, лід і підписи з теплим градієнтом `text-warm`, основний текст з мʼякою тінню `text-lift`); paper: кольори на бежевому. */
const variants = {
  eyebrow: { tag: "p", size: "text-eyebrow font-medium uppercase", dark: "text-accent-bright", paper: "text-accent-deep text-etched" },
  display: { tag: "h1", size: "font-display text-display-sm italic tracking-display md:text-display", dark: "heading-emboss", paper: "heading-letterpress" },
  heading: { tag: "h2", size: "font-display text-heading-sm font-normal italic tracking-display md:text-heading", dark: "heading-emboss", paper: "heading-letterpress" },
  title: { tag: "h3", size: "font-display text-title font-medium italic", dark: "heading-emboss", paper: "heading-letterpress" },
  lead: { tag: "p", size: "text-lead-sm md:text-lead", dark: "text-warm", paper: "font-medium text-ink-on-paper text-etched" },
  body: { tag: "p", size: "text-body-sm md:text-body", dark: "text-ink-muted text-lift", paper: "font-medium text-ink-on-paper text-etched" },
  quote: { tag: "p", size: "font-display text-quote font-medium italic", dark: "text-accent", paper: "text-accent-deep text-etched" },
  caption: { tag: "p", size: "text-caption font-medium uppercase", dark: "text-warm", paper: "text-ink-on-paper text-etched" },
} as const;

export type TextVariant = keyof typeof variants;

type Props = HTMLAttributes<HTMLElement> & {
  variant: TextVariant;
  as?: ElementType;
  /** Спокійна подача: вільніший інтерліньяж (для лісової теми). */
  calm?: boolean;
  /** Кольори для бежевого фону. */
  onPaper?: boolean;
};

export function Text({ variant, as, calm, onPaper, className, ...rest }: Props) {
  const v = variants[variant];
  const Tag = (as ?? v.tag) as ElementType;
  const cls = [v.size, onPaper ? v.paper : v.dark, calm ? "leading-relaxed" : "", className].filter(Boolean).join(" ");
  return <Tag className={cls} {...rest} />;
}
