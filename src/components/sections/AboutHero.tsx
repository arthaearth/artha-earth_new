"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { SectionEdge } from "../decor/SectionEdge";
import { Spiral } from "../decor/Spiral";
import { Divider } from "../ui/Divider";
import { Text } from "../ui/Text";
import { useIntro } from "../motion/useIntro";
import type { Lang } from "@/i18n";
import { ABOUT_BY_LANG } from "./aboutText";

/** Плавно підводить заголовок «Мій шлях» під шапку; розкладка ще змінюється (фото зменшується), тому ціль перераховується щокадру. Користувач може перебити прокруткою. */
function followPath(path: HTMLElement, calm: boolean) {
  const margin = parseFloat(getComputedStyle(path).scrollMarginTop) || 0;
  if (calm) {
    window.scrollBy(0, path.getBoundingClientRect().top - margin);
    return;
  }
  let stop = false;
  const cancel = () => {
    stop = true;
  };
  window.addEventListener("wheel", cancel, { once: true, passive: true });
  window.addEventListener("touchstart", cancel, { once: true, passive: true });
  const t0 = performance.now();
  const step = () => {
    if (stop) return;
    const dy = path.getBoundingClientRect().top - margin;
    const done = performance.now() - t0 > 900 && Math.abs(dy) < 1;
    window.scrollBy(0, Math.abs(dy) < 1 ? dy : dy * 0.16);
    if (done || performance.now() - t0 > 3000) return;
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/** Сторінка «Про мене» на одному екрані: фото й текст, а після «Дізнатися більше» фото зменшується вліво і знизу з'являються блоки історії (`children`). */
export function AboutHero({ lang, open, onToggle, embedded = false, children }: { lang: Lang; open: boolean; onToggle: () => void; embedded?: boolean; children?: ReactNode }) {
  const { INTRO, INTRO_CLOSING, LEAD, PERSON, UI } = ABOUT_BY_LANG[lang];
  // фото «летить» на нове місце: запам'ятовуємо, де воно було, і після зміни розкладки програємо рух від старої позиції
  const sectionRef = useRef<HTMLElement>(null);
  const figureRef = useRef<HTMLElement>(null);
  // вихід першого екрана лише на окремій сторінці «Про мене»; на головній блок нижче першого екрана
  useIntro(sectionRef, !embedded);
  // окрема сторінка: вихід першого екрана (data-intro); на головній блок нижче першого екрана й з'являється при прокручуванні (data-reveal)
  const reveal = { title: "title", divider: "draw", media: "media" } as Record<string, string>;
  const intro = (role: string) => (embedded ? { "data-reveal": reveal[role] ?? "slide" } : { "data-intro": role });
  const fromTop = useRef<number | null>(null);
  const opening = useRef(false);
  const toggle = () => {
    opening.current = !open;
    fromTop.current = figureRef.current?.getBoundingClientRect().top ?? null;
    onToggle();
  };
  useLayoutEffect(() => {
    const el = figureRef.current;
    const from = fromTop.current;
    fromTop.current = null;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // після «Дізнатися більше» одразу показуємо «Мій шлях»
    if (opening.current) {
      opening.current = false;
      const path = document.getElementById("story-path");
      if (path) followPath(path, calm);
    }
    if (!el || from === null || calm) return;
    const dy = from - el.getBoundingClientRect().top;
    if (Math.abs(dy) < 2) return;
    el.animate([{ transform: `translateY(${dy}px)` }, { transform: "translateY(0)" }], { duration: 700, easing: "cubic-bezier(0.22, 0.8, 0.26, 1)" });
  }, [open]);
  return (
    <section
      ref={sectionRef}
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
      <div className={["flex flex-col gap-8 pt-8 md:pt-section-sm lg:flex-row lg:gap-16 xl:gap-24", open ? "md:flex-row md:items-start md:gap-10 lg:items-start lg:pt-16" : "lg:items-center lg:pt-16"].join(" ")}>
        {/* телефон: підпис «Про мене», імʼя й лінія стоять над фото (на ширших екранах вони в колонці тексту) */}
        <div className="md:hidden">
          <Text variant="eyebrow" onPaper {...intro("label")}>
            {PERSON.eyebrow}
          </Text>
          <p className="mt-4 font-display text-heading-sm font-medium heading-letterpress" {...intro("text")}>{PERSON.name}</p>
          <p className="mt-2 text-body-sm font-medium text-ink-on-paper text-etched" {...intro("text")}>{PERSON.role}</p>
          <Divider onPaper className="mt-8 max-w-56" {...intro("divider")} />
        </div>
        {/* фото в світлій рамці-паспарту з м'якою тінню; підпис під ним */}
        <figure
          ref={figureRef}
          className={[
            "flex shrink-0 flex-col items-center gap-3 transition-all duration-700 ease-out motion-reduce:transition-none",
            open ? "w-36 md:w-44 lg:w-44" : "w-full lg:w-112",
          ].join(" ")}
        >
          <div className="group relative aspect-3/4 w-full max-w-md overflow-hidden border-6 border-paper shadow-photo ring-1 ring-line/40" {...intro("media")}>
            <div data-parallax className="absolute inset-0">
            <Image
              src="/images/about-photo.jpg"
              alt={UI.photoAlt}
              fill
              priority={!embedded}
              sizes="(min-width: 1024px) 32vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
            </div>
          </div>
          <figcaption {...intro("text")} className={["text-center font-semibold uppercase text-ink-on-paper text-etched", open ? "hidden md:block md:text-micro" : "text-caption-fluid whitespace-nowrap md:whitespace-normal md:text-caption"].join(" ")}>
            {UI.caption}
          </figcaption>
        </figure>

        <div className="min-w-0 flex-1">
          <div className="hidden md:block">
            <Text variant="eyebrow" onPaper {...intro("label")}>
              {PERSON.eyebrow}
            </Text>
            <p className="mt-4 font-display text-heading-sm font-medium heading-letterpress" {...intro("text")}>{PERSON.name}</p>
            <p className="mt-2 text-body-sm font-medium text-ink-on-paper text-etched" {...intro("text")}>{PERSON.role}</p>
            <Divider onPaper className="mt-8 max-w-56" {...intro("divider")} />
          </div>
          <Text variant="heading" as={embedded ? "h2" : "h1"} onPaper id="about-title" className="font-medium md:mt-5" {...intro("title")}>
            {UI.heading}
          </Text>
          <Text variant="lead" onPaper {...intro("text")} className={["font-medium text-ink-on-paper", open ? "mt-4" : "mt-5"].join(" ")}>
            {LEAD}</Text>
          <div className="mt-4 grid gap-3">
            {INTRO.map((t) => (
              <Text key={t} variant="body" onPaper {...intro("text")} className="font-medium text-ink-on-paper">
                {t}
              </Text>
            ))}
          </div>
          {/* завершальна думка окремо: лінія зверху, курсив без рамки */}
          <Divider onPaper className="mt-6 max-w-56" {...intro("divider")} />
          <Text variant="quote" onPaper {...intro("text")} className="mt-5 font-semibold">
            {INTRO_CLOSING.join(" ")}
          </Text>
          {/* «Дізнатися більше» поруч із текстом: тиха кнопка-посилання, розгортає історію нижче */}
          <button
            type="button"
            aria-expanded={open}
            aria-controls="story-content"
            onClick={toggle}
            {...intro("text")}
            className="mt-3 inline-flex min-h-touch items-center gap-2 text-body font-semibold text-accent-deep hover:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-deep"
          >
            <span className="underline underline-offset-4">{open ? UI.less : UI.more}</span>
            <svg aria-hidden="true" viewBox="0 0 12 8" className={["w-3 transition-transform motion-reduce:transition-none", open ? "rotate-180" : ""].join(" ")} fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M1 1.5l5 5 5-5" />
            </svg>
          </button>
        </div>
      </div>
      {children}
    </section>
  );
}
