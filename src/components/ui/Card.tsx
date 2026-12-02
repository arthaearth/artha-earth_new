import type { ReactNode } from "react";
import { Text } from "./Text";

type Props = {
  title: string;
  /** Короткий рядок під заголовком: ціна, формат. */
  meta?: string;
  children: ReactNode;
  className?: string;
  calm?: boolean;
};

/** Картка виду консультації. Рамка декоративна, тому колір `line`. Не інтерактивна. */
export function Card({ title, meta, children, className, calm }: Props) {
  return (
    <article
      className={[
        "flex flex-col gap-4 rounded-card border border-line/40 bg-canvas-deep/50 p-6 sm:p-8",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Text variant="title">{title}</Text>
      {meta && <p className="text-caption font-medium uppercase text-accent">{meta}</p>}
      <div className={["text-body-sm text-ink-soft sm:text-body", calm ? "leading-relaxed" : ""].filter(Boolean).join(" ")}>{children}</div>
    </article>
  );
}
