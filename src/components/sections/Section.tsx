import Image from "next/image";
import type { ReactNode } from "react";
import { PineLine } from "../decor/PineLine";
import { Divider } from "../ui/Divider";
import { Text } from "../ui/Text";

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
  /** Край секції: перехід у наступну (SectionEdge). */
  edge?: ReactNode;
  /** Власний фон секції (абсолютні шари): лежить поза блоками, що з'являються при прокручуванні, тож стоїть на місці. */
  backdrop?: ReactNode;
};

/** Блок сторінки: eyebrow, заголовок і вміст з бічними полями макета. Тон змінює фон і кольори тексту. */
export function Section({ id, eyebrow, title, children, className, tone = "plain", pines = "canvas", fog, split, intro, edge, backdrop }: Props) {
  const forest = tone === "forest";
  const paper = tone === "paper";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={[
        "relative isolate scroll-mt-header-compact overflow-hidden px-gutter-sm py-section-sm md:px-gutter-md xl:px-gutter lg:py-section",
        paper ? "bg-paper" : "",
        forest && pines ? "pb-24 md:pb-40 lg:pb-48" : "",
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
                "pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-16 w-full md:h-28",
                pines === "paper" ? "text-paper" : "text-canvas",
              ].join(" ")}
            />
          )}
        </>
      )}
      {paper && fog && (
        <>
          {/* фон за зразком: бліді сосни опущені вниз, щоб не темнити текст угорі; до форми справа розчиняються */}
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <Image
              src="/images/hero-forest.jpg"
              alt=""
              fill
              sizes="100vw"
              className="translate-y-1/3 object-cover object-left opacity-28 mix-blend-multiply saturate-85 lg:opacity-34"
            />
            <div className="absolute inset-0 hidden bg-linear-to-l from-paper/70 via-paper/55 via-50% to-paper/0 lg:block" />
            <div className="fog-blur-right absolute inset-0 hidden lg:block" />
            <div className="absolute inset-0 bg-linear-to-b from-paper via-paper/90 via-35% to-paper/0 to-70%" />
            <div className="absolute inset-0 bg-linear-to-t from-paper/50 to-paper/0 to-25%" />
          </div>
        </>
      )}
      {tone === "plain" && <Divider className="absolute inset-x-0 top-0" />}
      {backdrop}
      {edge}
      {(() => {
        const head = (
          <>
            {eyebrow && (
              <Text variant="eyebrow" onPaper={paper} data-reveal="slide">
                {eyebrow}
              </Text>
            )}
            <Text variant="heading" onPaper={paper} id={`${id}-title`} className={eyebrow ? "mt-3" : ""} data-reveal="slide">
              {title}
            </Text>
          </>
        );
        return split ? (
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-24">
            <div>
              {head}
              {intro && <div className="mt-8" data-reveal="slide">{intro}</div>}
            </div>
            <div className="flex flex-col" data-reveal="slide">{children}</div>
          </div>
        ) : (
          <>
            {head}
            <div className="mt-8 md:mt-12" data-reveal="slide">{children}</div>
          </>
        );
      })()}
    </section>
  );
}
