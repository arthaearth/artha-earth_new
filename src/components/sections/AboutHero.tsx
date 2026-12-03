import Image from "next/image";
import type { ReactNode } from "react";
import { Spiral } from "../decor/Spiral";
import { Text } from "../ui/Text";

const PATH = [
  "Понад 15 років я працювала на керівній посаді у великій корпорації, і всі ці роки ведичні знання були частиною мого життя. Я застосовувала їх у професійній діяльності та на власному досвіді переконувалася в тому, як вони працюють.",
  "А коли почала допомагати іншим людям, зрозуміла, що справжня радість полягає не лише у професійних чи особистих досягненнях, а й у можливості змінити чиєсь життя на краще.",
  "Саме тоді я вперше відчула, що займаюся тим, заради чого прийшла в цей світ.",
];

/** Сторінка «Про мене» на одному екрані: фото й текст, а після «Читати далі» фото зменшується вліво і знизу з'являються блоки історії (`children`). */
export function AboutHero({ open, onToggle, children }: { open: boolean; onToggle: () => void; children?: ReactNode }) {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className={["relative isolate overflow-hidden bg-paper px-gutter-sm pb-section-sm pt-header md:px-gutter-md xl:px-gutter", open ? "lg:pb-8" : "lg:pb-section"].join(" ")}
    >
      {/* акварельні сосни фоном: найвиразніші зліва, до тексту справа розчиняються в беж */}
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className={["object-cover object-left-bottom mix-blend-multiply sepia saturate-300 brightness-150 transition-opacity duration-700", open ? "opacity-20 lg:opacity-25" : "opacity-20 lg:opacity-40"].join(" ")} />
        <div className="absolute inset-0 bg-linear-to-l from-paper via-paper/75 via-45% to-paper/0" />
        <div className="absolute inset-0 bg-linear-to-b from-paper via-paper/80 via-20% to-paper/0 to-60%" />
      </div>
      {/* велика спіраль з логотипа фоном: жирна лінія, світло-бежева, ледь помітна */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-2/3 -z-10 hidden -translate-y-1/2 md:-right-12 md:block">
        <Spiral strokeWidth={0.9} className="size-yantra text-ink-muted opacity-7 blur-sm" />
      </div>
      <div className={["flex flex-col gap-8 pt-section-sm lg:flex-row lg:items-center lg:gap-16 xl:gap-24", open ? "md:flex-row md:items-center md:gap-10 lg:pt-0" : "lg:pt-16"].join(" ")}>
        {/* фото в світлій рамці-паспарту з м'якою тінню; підпис під ним */}
        <figure
          className={[
            "flex shrink-0 flex-col items-center gap-3 transition-all duration-700 ease-out motion-reduce:transition-none",
            open ? "w-36 md:w-44 lg:w-44" : "w-full lg:w-1/2",
          ].join(" ")}
        >
          <div className="group relative aspect-3/4 w-full max-w-md overflow-hidden border-6 border-paper shadow-photo ring-1 ring-line/40">
            <Image
              src="/images/about-photo.jpg"
              alt="Фото провідниці консультацій Artha & Earth"
              fill
              priority
              sizes="(min-width: 1024px) 32vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>
          <figcaption className={["text-center text-micro font-medium uppercase text-ink-on-paper", open ? "hidden md:block" : ""].join(" ")}>
            Паломництво · Бадрінатх · Індія · червень 2026
          </figcaption>
        </figure>

        <div className={["min-w-0 flex-1", open ? "" : "max-w-lead"].join(" ")}>
          <Text variant="eyebrow" onPaper>
            Про мене
          </Text>
          <Text variant="heading" as="h1" onPaper id="about-title" className="mt-3">
            Знання, прожиті на власному досвіді.
          </Text>
          <Text variant="lead" onPaper className={["max-w-lead", open ? "mt-4" : "mt-8"].join(" ")}>
            Ведичні науки я почала вивчати у 2007 році, а з 2018 року навчаюся під керівництвом мого Вчителя — Шиви Вакья Сіддха Баби.
          </Text>
          <div className="mt-4 grid gap-3">
            {PATH.map((t) => (
              <Text key={t} variant="body" onPaper className="text-ink-on-paper-soft">
                {t}
              </Text>
            ))}
          </div>
          {/* «Читати далі» поруч із текстом: тиха кнопка-посилання, розгортає історію нижче */}
          <button
            type="button"
            aria-expanded={open}
            aria-controls="story-content"
            onClick={onToggle}
            className="mt-6 inline-flex min-h-touch items-center gap-2 text-body-sm font-medium text-accent-deep underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-deep"
          >
            {open ? "Згорнути" : "Читати далі"}
            <svg aria-hidden="true" viewBox="0 0 12 8" className={["w-3 transition-transform", open ? "rotate-180" : ""].join(" ")} fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M1 1.5l5 5 5-5" />
            </svg>
          </button>
        </div>
      </div>
      {children}
    </section>
  );
}
