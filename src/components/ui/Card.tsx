import type { ReactNode } from "react";
import { Text } from "./Text";

type Props = {
  title: string;
  /** Короткий рядок під заголовком: ціна, формат. */
  meta?: string;
  children: ReactNode;
  className?: string;
  calm?: boolean;
  /** Кольори для бежевого фону. */
  onPaper?: boolean;
};

/** Картка виду консультації. Рамка декоративна, тому колір `line`. Не інтерактивна. */
export function Card({ title, meta, children, className, calm, onPaper }: Props) {
  return (
    <article
      className={[
        "flex flex-col gap-4 rounded-card border p-6 md:p-8",
        onPaper ? "border-line/60 bg-paper-deep" : "border-line/40 bg-canvas-deep/50",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Text variant="title" onPaper={onPaper}>{title}</Text>
      {meta && <p className={["text-caption font-medium uppercase", onPaper ? "text-accent-deep text-etched" : "text-accent"].join(" ")}>{meta}</p>}
      <div className={["text-body-sm md:text-body", onPaper ? "font-medium text-ink-on-paper text-etched" : "text-ink-soft text-lift", calm ? "leading-relaxed" : ""].filter(Boolean).join(" ")}>{children}</div>
    </article>
  );
}
