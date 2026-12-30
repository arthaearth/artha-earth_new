import Image from "next/image";
import { GoldDust } from "../decor/GoldDust";
import { SriYantra } from "../decor/SriYantra";
import { Button } from "../ui/Button";
import { Divider } from "../ui/Divider";
import { Text } from "../ui/Text";
import { IntroSequence } from "../motion/IntroSequence";
import { PauseOffscreen } from "../motion/PauseOffscreen";
import type { Lang } from "@/i18n";

const TEXT = {
  uk: {
    eyebrow: "Давні ведичні знання для сучасного життя",
    title: "«Сила в спокої»",
    lead: ["Зрозумійте причини життєвих обставин.", "Відкрийте власні ресурси.", "Знайдіть ясність у прийнятті важливих життєвих рішень."],
    body: "Індивідуальні консультації з Астрології (Джйотіш), ведичної нумерології, Васту та Аюрведи.",
    quote: ["Не просто практикувати йогу. Жити в йозі.", "Бути світлом для себе і інших."],
    book: "Записатися на консультацію",
    approach: "Мій підхід",
    years: "Понад 15 років вивчення ведичних наук",
    directions: ["Джйотіш", "Нумерологія", "Васту", "Аюрведа"],
  },
  ru: {
    eyebrow: "Древние ведические знания для современной жизни",
    title: "«Сила в покое»",
    lead: ["Поймите причины жизненных обстоятельств.", "Откройте собственные ресурсы.", "Найдите ясность в принятии важных жизненных решений."],
    body: "Индивидуальные консультации по Астрологии (Джйотиш), ведической нумерологии, Васту и Аюрведе.",
    quote: ["Не просто практиковать йогу. Жить в йоге.", "Быть светом для себя и других."],
    book: "Записаться на консультацию",
    approach: "Мой подход",
    years: "Более 15 лет изучения ведических наук",
    directions: ["Джйотиш", "Нумерология", "Васту", "Аюрведа"],
  },
} satisfies Record<Lang, object>;

const rays = "pointer-events-none absolute mix-blend-screen h-auto rays-tint motion-reduce:animate-none md:motion-reduce:animate-none";

/** Перший екран: складається з компонентів системи (Text, Button, Divider) і декору. */
export function Hero({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  return (
    <section
      data-hero
      id="top"
      className="relative flex min-h-screen flex-col overflow-hidden bg-canvas pt-header md:h-screen md:min-h-hero-min md:max-h-hero-max"
    >
      {/* фільтри «течії» для золотої димки */}
      <svg width="0" height="0" className="absolute size-0" aria-hidden focusable="false">
        <filter id="smoke-warp-a" x="-12%" y="-12%" width="124%" height="124%">
          <feTurbulence type="fractalNoise" baseFrequency="0.0055 0.0085" numOctaves="2" seed="4" result="n">
            <animate attributeName="baseFrequency" dur="104s" repeatCount="indefinite" values="0.0055 0.0085;0.0085 0.0062;0.0058 0.0098;0.0055 0.0085" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="34" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="smoke-warp-b" x="-12%" y="-12%" width="124%" height="124%">
          <feTurbulence type="fractalNoise" baseFrequency="0.0075 0.005" numOctaves="2" seed="11" result="n">
            <animate attributeName="baseFrequency" dur="134s" repeatCount="indefinite" values="0.0075 0.005;0.005 0.0092;0.0092 0.0058;0.0075 0.005" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="42" xChannelSelector="G" yChannelSelector="R" />
        </filter>
      </svg>

      <Image src="/images/hero-forest.jpg" alt="" fill priority sizes="100vw" className="object-cover opacity-60" />
      {/* затемнення під текст: три шари з токенів поверхонь */}
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-canvas-deep/80 via-canvas-deep/25 via-55% to-transparent" />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-canvas/90 via-canvas/70 via-48% to-canvas/35" />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-canvas/70 to-transparent to-50%" />
      <div aria-hidden="true" className="absolute inset-0 bg-canvas-deep/50 md:hidden" />

      <Image src="/images/light-rays.png" alt="" width={1254} height={1254}
        className={`${rays} hidden md:block -right-1/25 -top-3/50 w-2/5 max-w-145 origin-rays animate-rays-1-sm md:animate-rays-1`} />
      <Image src="/images/light-rays.png" alt="" width={1254} height={1254} aria-hidden
        className={`${rays} hidden md:block right-3/100 -top-9/100 w-3/10 opacity-10 blur-xs animate-rays-2-sm md:animate-rays-2`} />

      <div aria-hidden="true" className="pointer-events-none absolute -right-30 top-yantra-top aspect-yantra w-yantra opacity-15 lg:opacity-30 xl:yantra-offset-left xl:right-auto xl:opacity-60">
        <div className="absolute inset-0 origin-yantra animate-orbit-cw motion-reduce:animate-none">
          <Image src="/images/yantra-glow-clean.png" alt="" fill sizes="(min-width: 1024px) 570px, 190px" quality={50} loading="eager" fetchPriority="high"
            className="object-contain lg:fx-smoke-a animate-smoke-1 motion-reduce:animate-none" />
        </div>
        <div className="absolute inset-0 hidden origin-yantra animate-orbit-ccw motion-reduce:animate-none lg:block">
          <Image src="/images/yantra-glow-clean.png" alt="" fill sizes="(min-width: 1024px) 570px, 190px" quality={50}
            className="object-contain opacity-60 mix-blend-screen lg:fx-smoke-b animate-smoke-2 motion-reduce:animate-none" />
        </div>
        <SriYantra />
        <div className="absolute -inset-11/50 mix-blend-screen animate-light motion-reduce:animate-none bg-yantra-light" />
      </div>
      <PauseOffscreen />
      <GoldDust />

      <IntroSequence>
      <div className="relative z-10 my-auto flex max-w-hero flex-col px-gutter-sm py-12 md:px-gutter-md md:py-0 xl:px-gutter">
        <Text variant="eyebrow" data-intro="label">{t.eyebrow}</Text>
        <Text variant="display" className="mb-6 mt-5" data-intro="title">{t.title}</Text>
        <Text variant="lead" className="max-w-lead" data-intro="text">
          {t.lead.map((l) => (
            <span key={l} className="block">{l}</span>
          ))}
        </Text>
        <Text variant="body" className="mt-5 max-w-sub" data-intro="text">
          {t.body}
        </Text>
        <Text variant="quote" className="mt-8" data-intro="text">{t.quote[0]} <span className="block">{t.quote[1]}</span></Text>
        <div className="mt-10 flex flex-wrap items-center gap-4 md:gap-9" data-intro="actions">
          <Button href="#booking" withArrow className="w-full md:w-auto">{t.book}</Button>
          <Button href="#approach" variant="outline" className="w-full md:w-auto">{t.approach}</Button>
        </div>
      </div>

      <div className="relative z-10 grid items-center gap-2 px-gutter-sm pb-4.5 pt-3.5 md:gap-6 md:px-gutter-md lg:h-strip lg:grid-cols-bar xl:px-gutter lg:py-0">
        <Divider className="absolute inset-x-0 top-0" />
        {/* тиха підказка, що сторінка гортається: без тексту, не клікабельна */}
        <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className="pointer-events-none absolute inset-x-0 bottom-full mx-auto mb-4 hidden size-6 animate-scroll-cue text-accent motion-reduce:animate-none md:block">
          <path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="whitespace-nowrap text-caption-fluid font-medium uppercase text-warm md:text-caption" data-intro="text">
          {t.years}
        </span>
        <ul className="lg:col-start-2 flex flex-nowrap gap-list whitespace-nowrap text-caption-fluid font-medium uppercase text-warm md:text-caption" data-intro="text">
          {t.directions.map((d, i) => (
            <li key={d} className="flex gap-list">
              {i > 0 && <span aria-hidden="true" className="font-bold text-ink-muted">·</span>}
              {d}
            </li>
          ))}
        </ul>
      </div>
      </IntroSequence>
    </section>
  );
}
