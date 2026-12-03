import Image from "next/image";
import { SectionEdge } from "../decor/SectionEdge";
import { Divider } from "../ui/Divider";
import { Text } from "../ui/Text";
import { APPROACH as A } from "./approachText";

const SECTION = "relative isolate flex min-h-view flex-col justify-center overflow-hidden px-gutter-sm pb-24 md:px-gutter-md lg:pb-section xl:px-gutter scroll-mt-header-compact";

/** Блок «Мій підхід»: темний, лід, три кроки із золотою нумерацією і цитата-підсумок. */
export function ApproachBlock() {
  const steps = [
    { n: "01", title: "Запит", text: A.person },
    { n: "02", title: "Дослідження", text: A.explore },
    { n: "03", title: "Бачення", text: A.result },
  ];
  return (
    <section id="approach" aria-labelledby="approach-title" className={[SECTION, "bg-canvas"].join(" ")}>
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className="object-cover opacity-40" />
        <div className="absolute inset-0 bg-linear-to-b from-canvas via-canvas/80 to-canvas" />
      </div>
      <div className="pt-section-sm lg:pt-16">
        <Text variant="eyebrow">Мій підхід</Text>
        <Text variant="heading" as="h2" id="approach-title" className="mt-3">Знання як внутрішнє світло</Text>
        <Text variant="lead" className="mt-6 max-w-lead">{A.lead}</Text>
        <Text variant="body" className="mt-4 max-w-lead text-ink-soft">{A.whole}</Text>
        <ol className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-12">
          {steps.map((s) => (
            <li key={s.n}>
              <Divider />
              <span className="mt-4 block font-display text-heading-sm italic text-accent">{s.n}</span>
              <h3 className="mt-2 font-display text-title font-medium italic text-ink">{s.title}</h3>
              <p className="mt-3 text-body-sm text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
        <Text variant="quote" className="mt-12 max-w-lead">{A.closing}</Text>
      </div>
      <SectionEdge to="paper" />
    </section>
  );
}
