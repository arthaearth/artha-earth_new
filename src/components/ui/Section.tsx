import Image from "next/image";
import type { ReactNode } from "react";
import { PineLine } from "../decor/PineLine";
import { Divider } from "./Divider";
import { Text } from "./Text";

export type SectionTone = "plain" | "forest" | "paper";

type Props = {
  /** Якір для меню (#about, #services…). */
  id: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
  className?: string;
  /** plain: як перший екран. forest: ліс і спокійніша типографіка. paper: бежевий фон. */
  tone?: SectionTone;
  /** Для forest: колір силуету сосен збігається з фоном наступного блоку. false: без сосен. */
  pines?: "canvas" | "paper" | false;
};

/** Блок сторінки: eyebrow, заголовок і вміст з бічними полями макета. Тон змінює фон і кольори тексту. */
export function Section({ id, eyebrow, title, children, className, tone = "plain", pines = "canvas" }: Props) {
  const forest = tone === "forest";
  const paper = tone === "paper";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={[
        "relative isolate scroll-mt-header overflow-hidden px-gutter-sm py-section-sm sm:px-gutter-md lg:px-gutter lg:py-section",
        paper ? "bg-paper" : "",
        forest && pines ? "pb-24 sm:pb-40 lg:pb-48" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {forest && (
        <>
          <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-45" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-canvas via-canvas/65 to-canvas-deep/80" />
          {pines && (
            <PineLine
              className={[
                "pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-16 w-full sm:h-28",
                pines === "paper" ? "text-paper" : "text-canvas",
              ].join(" ")}
            />
          )}
        </>
      )}
      {tone === "plain" && <Divider className="absolute inset-x-0 top-0" />}
      {eyebrow && (
        <Text variant="eyebrow" onPaper={paper}>
          {eyebrow}
        </Text>
      )}
      <Text variant="heading" onPaper={paper} id={`${id}-title`} className={eyebrow ? "mt-3" : ""}>
        {title}
      </Text>
      <div className="mt-8 sm:mt-12">{children}</div>
    </section>
  );
}
