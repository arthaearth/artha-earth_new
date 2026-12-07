import Image from "next/image";
import type { ReactNode } from "react";
import { SectionEdge } from "../decor/SectionEdge";
import { Spiral } from "../decor/Spiral";
import { Divider } from "../ui/Divider";
import { Text } from "../ui/Text";
import type { Lang } from "@/i18n";
import { ABOUT_BY_LANG } from "./aboutText";

/** Сторінка «Про мене» на одному екрані: фото й текст, а після «Читати далі» фото зменшується вліво і знизу з'являються блоки історії (`children`). */
export function AboutHero({ lang, open, onToggle, embedded = false, expanded = false, moreHref, children }: { lang: Lang; open: boolean; onToggle: () => void; embedded?: boolean; expanded?: boolean; /** Адреса сторінки «Про мене»: замість «Читати далі» стоїть посилання «Більше про мене». */ moreHref?: string; children?: ReactNode }) {
  const { INTRO, INTRO_CLOSING, LEAD, PERSON, UI } = ABOUT_BY_LANG[lang];
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className={["relative isolate flex min-h-view flex-col justify-center overflow-hidden bg-paper px-gutter-sm pb-18 md:px-gutter-md md:pb-26 xl:px-gutter", embedded ? "scroll-mt-header-compact" : "pt-header", ""].join(" ")}
    >
      {/* акварельні сосни фоном: найвиразніші зліва, до тексту справа розчиняються в беж */}
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className={["object-cover object-left-bottom mix-blend-multiply sepia saturate-300 brightness-150 transition-opacity duration-700", open ? "opacity-15 lg:opacity-20" : "opacity-15 lg:opacity-30"].join(" ")} />
        <div className="absolute inset-0 bg-linear-to-l from-paper via-paper/75 via-45% to-paper/0" />
        <div className="absolute inset-0 bg-linear-to-b from-paper via-paper/80 via-20% to-paper/0 to-60%" />
      </div>
      {embedded && <SectionEdge to="canvas" />}
      {/* велика спіраль з логотипа фоном: жирна лінія, світло-бежева, ледь помітна */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-2/3 -z-10 hidden -translate-y-1/2 md:-right-12 md:block">
        <Spiral strokeWidth={0.9} className="size-yantra text-ink-muted opacity-7 blur-sm" />
      </div>
      <div className={["flex flex-col gap-8 pt-8 md:pt-section-sm lg:flex-row lg:items-center lg:gap-16 xl:gap-24", open ? "md:flex-row md:items-center md:gap-10 lg:pt-16" : "lg:pt-16"].join(" ")}>
        {/* телефон: підпис «Про мене», імʼя й лінія стоять над фото (на ширших екранах вони в колонці тексту) */}
        <div className="md:hidden">
          <Text variant="eyebrow" onPaper>
            {PERSON.eyebrow}
          </Text>
          <p className="mt-4 font-display text-heading-sm font-medium heading-letterpress">{PERSON.name}</p>
          <p className="mt-2 text-body-sm font-medium text-ink-on-paper text-etched">{PERSON.role}</p>
          <Divider onPaper className="mt-8 max-w-56" />
        </div>
        {/* фото в світлій рамці-паспарту з м'якою тінню; підпис під ним */}
        <figure
          className={[
            "flex shrink-0 flex-col items-center gap-3 transition-all duration-700 ease-out motion-reduce:transition-none",
            open ? "w-36 md:w-44 lg:w-44" : "w-full lg:w-112",
          ].join(" ")}
        >
          <div className="group relative aspect-3/4 w-full max-w-md overflow-hidden border-6 border-paper shadow-photo ring-1 ring-line/40">
            <Image
              src="/images/about-photo.jpg"
              alt={UI.photoAlt}
              fill
              priority
              sizes="(min-width: 1024px) 32vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>
          <figcaption className={["text-center font-semibold uppercase text-ink-on-paper text-etched", open ? "hidden md:block md:text-micro" : "text-caption-fluid whitespace-nowrap md:whitespace-normal md:text-caption"].join(" ")}>
            {UI.caption}
          </figcaption>
        </figure>

        <div className="min-w-0 flex-1">
          <div className="hidden md:block">
            <Text variant="eyebrow" onPaper>
              {PERSON.eyebrow}
            </Text>
            <p className="mt-4 font-display text-heading-sm font-medium heading-letterpress">{PERSON.name}</p>
            <p className="mt-2 text-body-sm font-medium text-ink-on-paper text-etched">{PERSON.role}</p>
            <Divider onPaper className="mt-8 max-w-56" />
          </div>
          <Text variant="heading" as={embedded ? "h2" : "h1"} onPaper id="about-title" className="font-medium md:mt-5">
            {UI.heading}
          </Text>
          <Text variant="lead" onPaper className={["font-medium text-ink-on-paper", open ? "mt-4" : "mt-8"].join(" ")}>
            {LEAD}</Text>
          <div className="mt-4 grid gap-3">
            {INTRO.map((t) => (
              <Text key={t} variant="body" onPaper className="font-medium text-ink-on-paper">
                {t}
              </Text>
            ))}
          </div>
          {/* завершальна думка окремо: лінія зверху, курсив без рамки */}
          <Divider onPaper className="mt-6 max-w-56" />
          <Text variant="quote" onPaper className="mt-5 font-semibold">
            {INTRO_CLOSING.join(" ")}
          </Text>
          {/* «Читати далі» поруч із текстом: тиха кнопка-посилання, розгортає історію нижче */}
          {moreHref && (
            <a
              href={moreHref}
              className="mt-6 inline-flex min-h-touch items-center gap-2 text-body-sm font-semibold text-accent-deep hover:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-deep"
            >
              <span className="underline underline-offset-4">{UI.shortLink}</span>
              <span aria-hidden="true">→</span>
            </a>
          )}
          {!expanded && !moreHref && (
          <button
            type="button"
            aria-expanded={open}
            aria-controls="story-content"
            onClick={onToggle}
            className="mt-6 inline-flex min-h-touch items-center gap-2 text-body-sm font-medium text-accent-deep underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-deep"
          >
            {open ? UI.less : UI.more}
            <svg aria-hidden="true" viewBox="0 0 12 8" className={["w-3 transition-transform", open ? "rotate-180" : ""].join(" ")} fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M1 1.5l5 5 5-5" />
            </svg>
          </button>
          )}
        </div>
      </div>
      {children}
    </section>
  );
}
