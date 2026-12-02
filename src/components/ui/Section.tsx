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
  /** Для paper: ледь помітний туманний ліс на фоні. */
  fog?: boolean;
  /** Двоколонкова розкладка: заголовок і `intro` ліворуч, вміст праворуч (від 1100 px). */
  split?: boolean;
  intro?: ReactNode;
};

/** Блок сторінки: eyebrow, заголовок і вміст з бічними полями макета. Тон змінює фон і кольори тексту. */
export function Section({ id, eyebrow, title, children, className, tone = "plain", pines = "canvas", fog, split, intro }: Props) {
  const forest = tone === "forest";
  const paper = tone === "paper";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={[
        "relative isolate scroll-mt-header overflow-hidden px-gutter-sm py-section-sm sm:px-gutter-md lg:px-gutter lg:py-section",
        paper ? "bg-paper" : "",
        paper && fog ? "pb-48 lg:pb-section" : "",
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
      {paper && fog && (
        <>
          {/* на телефоні картинка лежить окремою смугою знизу, на ширших екранах займає весь блок */}
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-96 lg:inset-0 lg:h-auto">
            <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className="object-cover opacity-55 mix-blend-multiply contrast-50 brightness-125" />
            {/* дымка: верх закрито туманом (заголовок, текст, поля), дерева проступають нижче, де тексту немає */}
            <div className="absolute inset-0 bg-linear-to-b from-paper via-paper/75 via-35% to-paper/0 to-75% lg:via-paper/90 lg:via-34% lg:to-60%" />
            {/* низ трохи світліший: мʼяка дымка в самому низу блока */}
            <div className="absolute inset-0 bg-linear-to-t from-paper/45 to-paper/0 to-40%" />
            {/* лівий край світліший: без темної плями в куті */}
            <div className="absolute inset-0 bg-linear-to-r from-paper/70 to-paper/0 to-40% lg:from-paper/75 lg:to-35%" />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 hidden bg-linear-to-l from-paper via-paper/80 via-58% to-paper/0 lg:block"
          />
        </>
      )}
      {tone === "plain" && <Divider className="absolute inset-x-0 top-0" />}
      {(() => {
        const head = (
          <>
            {eyebrow && (
              <Text variant="eyebrow" onPaper={paper}>
                {eyebrow}
              </Text>
            )}
            <Text variant="heading" onPaper={paper} id={`${id}-title`} className={eyebrow ? "mt-3" : ""}>
              {title}
            </Text>
          </>
        );
        return split ? (
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-24">
            <div>
              {head}
              {intro && <div className="mt-6 sm:mt-8">{intro}</div>}
            </div>
            <div>{children}</div>
          </div>
        ) : (
          <>
            {head}
            <div className="mt-8 sm:mt-12">{children}</div>
          </>
        );
      })()}
    </section>
  );
}
