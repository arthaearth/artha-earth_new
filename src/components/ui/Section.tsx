import type { ReactNode } from "react";
import { Text } from "./Text";

type Props = {
  /** Якір для меню (#about, #services…). */
  id: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
  className?: string;
};

/** Блок сторінки: заголовок, підпис-акцент і вміст з бічними полями макета. */
export function Section({ id, eyebrow, title, children, className }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={[
        "scroll-mt-header px-gutter-sm py-section-sm sm:px-gutter-md lg:px-gutter lg:py-section",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {eyebrow && <Text variant="eyebrow">{eyebrow}</Text>}
      <Text variant="heading" id={`${id}-title`} className={eyebrow ? "mt-3" : ""}>
        {title}
      </Text>
      <div className="mt-8 sm:mt-12">{children}</div>
    </section>
  );
}
