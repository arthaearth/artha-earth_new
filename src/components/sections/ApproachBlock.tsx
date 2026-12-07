import Image from "next/image";
import { SectionEdge } from "../decor/SectionEdge";
import { Spiral } from "../decor/Spiral";
import { Text } from "../ui/Text";
import { APPROACH as A, IDEAS as I } from "./approachText";

const SECTION = "relative isolate flex min-h-view flex-col justify-center overflow-hidden px-gutter-sm pb-22 md:px-gutter-md md:pb-26 xl:px-gutter scroll-mt-header-compact";

/** Блок «Мій підхід»: темний ліс, у стилі блоку консультацій: заголовок по центру, три обʼємні картки кроків, підсумок. */
export function ApproachBlock() {
  const steps = [
    { n: "01", title: "Запит", text: A.person },
    { n: "02", title: "Дослідження", text: A.explore },
    { n: "03", title: "Розуміння", text: A.result },
  ];
  return (
    <section id="approach" aria-labelledby="approach-title" className={[SECTION, "bg-canvas"].join(" ")}>
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className="object-cover opacity-60" />
        <div className="absolute inset-0 bg-linear-to-b from-canvas via-canvas/60 to-canvas/90" />
        <div className="absolute inset-0 bg-linear-to-r from-canvas/70 via-transparent to-canvas/70" />
      </div>
      <div className="w-full pt-section-sm lg:pt-16">
        <Text variant="eyebrow">Мій підхід</Text>
        <Text variant="heading" as="h2" id="approach-title" className="mt-3 md:whitespace-nowrap">Знання як внутрішнє світло</Text>
        <span aria-hidden="true" className="mt-6 block h-px w-full max-w-40 bg-linear-to-r from-line via-line/60 to-transparent" />
        <div className="mt-8">
          <p className="font-display text-title font-medium italic text-accent">{I.light}</p>
          <ul className="mt-6 grid gap-6">
            {[A.lead, A.remember, A.value].map((t) => (
              <li key={t} className="flex gap-4">
                <Spiral className="mt-1 size-5 shrink-0 text-line/60" strokeWidth={2} />
                <p className="w-full text-lead-sm text-warm">{t}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ol className="mt-10 grid w-full gap-6 lg:mt-12 lg:grid-cols-3 lg:gap-8">
        {steps.map((s) => (
          <li key={s.n} className="flex">
            <article className="card-glass relative flex w-full flex-col rounded-card p-6 shadow-card-emboss md:p-8">
              <span aria-hidden="true" className="absolute right-5 top-5 font-display text-title italic text-line/60">{s.n}</span>
              <h3 className="heading-emboss font-display text-title font-medium italic">{s.title}</h3>
              <span aria-hidden="true" className="mt-4 block h-px w-16 bg-linear-to-r from-line to-transparent" />
              <p className="mt-5 text-body-sm text-ink-soft text-lift md:text-body">{s.text}</p>
            </article>
          </li>
        ))}
      </ol>
      <SectionEdge to="paper" />
    </section>
  );
}
