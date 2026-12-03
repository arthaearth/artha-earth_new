import Image from "next/image";
import { LineIcon, type LineIconName } from "../decor/LineIcon";
import { SectionEdge } from "../decor/SectionEdge";
import { Spiral } from "../decor/Spiral";
import { Text } from "../ui/Text";
import { APPROACH as A, IDEAS as I } from "./approachText";

const SECTION = "relative isolate flex min-h-view flex-col justify-center overflow-hidden px-gutter-sm pb-24 md:px-gutter-md lg:pb-section xl:px-gutter scroll-mt-header-compact";

/** Блок «Мій підхід»: темний ліс, по центру слова про людину, три кроки з нумерацією і цитата-підсумок. */
export function ApproachBlock() {
  const steps: { n: string; title: string; text: string; icon: LineIconName }[] = [
    { n: "01", title: "Запит", text: A.person, icon: "target" },
    { n: "02", title: "Дослідження", text: A.explore, icon: "leaf" },
    { n: "03", title: "Розуміння", text: A.result, icon: "eye" },
  ];
  return (
    <section id="approach" aria-labelledby="approach-title" className={[SECTION, "bg-canvas"].join(" ")}>
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className="object-cover opacity-60" />
        <div className="absolute inset-0 bg-linear-to-b from-canvas via-canvas/60 to-canvas/90" />
        <div className="absolute inset-0 bg-linear-to-r from-canvas/70 via-transparent to-canvas/70" />
      </div>
      <div className="pt-section-sm text-center lg:pt-16">
        <Text variant="eyebrow">Мій підхід</Text>
        <Text variant="heading" as="h2" id="approach-title" className="mx-auto mt-4">Знання як внутрішнє світло</Text>
        <Text variant="lead" className="mx-auto mt-6 max-w-lead">{A.lead}</Text>
        <Text variant="body" className="mx-auto mt-4 max-w-lead text-ink-soft">{A.whole}</Text>
        <Text variant="quote" className="mx-auto mt-6 max-w-lead">{I.light}</Text>
        <div aria-hidden="true" className="mx-auto mt-10 flex max-w-xs items-center gap-4 text-line">
          <span className="h-px flex-1 bg-linear-to-r from-transparent to-line" />
          <Spiral className="size-6" strokeWidth={1} />
          <span className="h-px flex-1 bg-linear-to-l from-transparent to-line" />
        </div>
        <ol className="mx-auto mt-12 grid max-w-6xl gap-10 text-left lg:grid-cols-3 lg:gap-0">
          {steps.map((s) => (
            <li key={s.n} className="lg:border-l lg:border-line/40 lg:px-8 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0">
              <div aria-hidden="true" className="flex items-center gap-4 text-accent">
                <span className="font-display text-title italic">{s.n}</span>
                <span className="h-px flex-1 bg-line/60" />
                <LineIcon name={s.icon} className="size-6" />
              </div>
              <h3 className="mt-4 font-display text-title font-medium italic text-ink">
                <span aria-hidden="true" className="mr-3 text-ink-muted">—</span>
                {s.title}
              </h3>
              <p className="mt-3 text-body-sm text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
        <div aria-hidden="true" className="mx-auto mt-12 flex max-w-xs items-center gap-4 text-line">
          <span className="h-px flex-1 bg-linear-to-r from-transparent to-line" />
          <span className="font-display text-title text-accent">“</span>
          <span className="h-px flex-1 bg-linear-to-l from-transparent to-line" />
        </div>
        <Text variant="body" className="mx-auto mt-6 max-w-lead text-ink-soft">{A.closing}</Text>
        <Text variant="quote" className="mx-auto mt-4 max-w-lead">{I.remember}</Text>
      </div>
      <SectionEdge to="paper" />
    </section>
  );
}
