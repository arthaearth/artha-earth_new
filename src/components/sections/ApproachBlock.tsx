import Image from "next/image";
import { SectionEdge } from "../decor/SectionEdge";
import { Spiral } from "../decor/Spiral";
import { Divider } from "../ui/Divider";
import { Text } from "../ui/Text";
import type { Lang } from "@/i18n";
import { APPROACH_BY_LANG, IDEAS_BY_LANG } from "./approachText";

const TEXT = {
  uk: { eyebrow: "Мій підхід", title: "Знання як внутрішнє світло", steps: ["Запит", "Дослідження", "Розуміння"] },
  ru: { eyebrow: "Мой подход", title: "Знание как внутренний свет", steps: ["Запрос", "Исследование", "Понимание"] },
};

const SECTION = "relative isolate flex min-h-view flex-col justify-center overflow-hidden px-gutter-sm pb-18 md:px-gutter-md md:pb-26 xl:px-gutter scroll-mt-header-compact";

/** Блок «Мій підхід»: темний ліс, у стилі блоку консультацій: заголовок по центру, три обʼємні картки кроків, підсумок. */
export function ApproachBlock({ lang }: { lang: Lang }) {
  const A = APPROACH_BY_LANG[lang];
  const I = IDEAS_BY_LANG[lang];
  const t = TEXT[lang];
  const steps = [
    { n: "01", title: t.steps[0], text: A.person },
    { n: "02", title: t.steps[1], text: A.explore },
    { n: "03", title: t.steps[2], text: A.result },
  ];
  return (
    <section id="approach" aria-labelledby="approach-title" className={[SECTION, "bg-canvas"].join(" ")}>
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className="object-cover opacity-60" />
        <div className="absolute inset-0 bg-linear-to-b from-canvas via-canvas/60 to-canvas/90" />
        <div className="absolute inset-0 bg-linear-to-r from-canvas/70 via-transparent to-canvas/70" />
      </div>
      <div className="w-full pt-8 md:pt-section-sm lg:pt-16">
        <Text variant="eyebrow" data-reveal="slide">{t.eyebrow}</Text>
        <Text variant="heading" as="h2" id="approach-title" className="mt-3 md:whitespace-nowrap" data-reveal="title">{t.title}</Text>
        <Divider className="mt-6 max-w-56" data-reveal="draw" />
        <div className="mt-8">
          <p className="font-display text-title font-medium italic text-accent" data-reveal="slide">{I.light}</p>
          <ul className="mt-6 grid gap-6">
            {[A.lead, A.remember, A.value].map((t) => (
              <li key={t} className="flex gap-4" data-reveal="slide">
                <Spiral className="mt-1 size-5 shrink-0 text-line/60" strokeWidth={2} />
                <p className="w-full text-lead-sm text-warm">{t}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 font-display text-title font-medium italic text-accent" data-reveal="slide">{A.shine}</p>
        </div>
      </div>
      <ol className="mt-10 grid w-full gap-6 lg:mt-12 lg:grid-cols-3 lg:gap-8">
        {steps.map((s) => (
          <li key={s.n} className="flex" data-reveal="slide">
            <article className="card-glass card-shimmer relative flex w-full flex-col rounded-card p-6 shadow-card-emboss md:p-8">
              <span aria-hidden="true" className="absolute right-5 top-5 font-display text-title italic text-line/60">{s.n}</span>
              <h3 className="heading-emboss font-display text-title font-medium italic">{s.title}</h3>
              <Divider className="mt-4 max-w-20" />
              <p className="mt-5 text-body-sm text-ink-soft text-lift">{s.text}</p>
            </article>
          </li>
        ))}
      </ol>
      <SectionEdge to="paper" />
    </section>
  );
}
