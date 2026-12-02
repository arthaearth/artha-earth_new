import Image from "next/image";
import type { ReactNode } from "react";
import { PineLine } from "../decor/PineLine";
import { Divider } from "./Divider";
import { Text } from "./Text";

type Props = {
  /** Якір для меню (#about, #services…). */
  id: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
  className?: string;
  /** plain: як перший екран. forest: ліс, силует сосен, спокійніша типографіка. */
  tone?: "plain" | "forest";
};

/** Блок сторінки: золота лінія, eyebrow, заголовок і вміст з бічними полями макета. */
export function Section({ id, eyebrow, title, children, className, tone = "plain" }: Props) {
  const forest = tone === "forest";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={[
        "relative isolate scroll-mt-header overflow-hidden px-gutter-sm py-section-sm sm:px-gutter-md lg:px-gutter lg:py-section",
        forest ? "pb-24 sm:pb-40 lg:pb-48" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {forest ? (
        <>
          <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-45" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-canvas via-canvas/65 to-canvas-deep/80" />
          <PineLine className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-16 w-full text-canvas sm:h-28" />
        </>
      ) : (
        <Divider className="absolute inset-x-0 top-0" />
      )}
      {eyebrow && <Text variant="eyebrow">{eyebrow}</Text>}
      <Text variant="heading" id={`${id}-title`} className={eyebrow ? "mt-3" : ""}>
        {title}
      </Text>
      <div className="mt-8 sm:mt-12">{children}</div>
    </section>
  );
}
