import Image from "next/image";
import { Spiral } from "../decor/Spiral";
import { Text } from "../ui/Text";

/** Перший екран сторінки «Про мене»: фото в світлій рамці на тлі акварельних сосен; справа заголовок, текст і короткі факти. */
export function AboutHero({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative isolate overflow-hidden bg-paper px-gutter-sm pb-section-sm pt-header md:px-gutter-md lg:pb-section xl:px-gutter"
    >
      {/* акварельні сосни фоном: найвиразніші зліва, до тексту справа розчиняються в беж */}
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className="object-cover object-left-bottom opacity-25 md:opacity-40 mix-blend-multiply sepia saturate-300 brightness-150" />
        <div className="absolute inset-0 bg-linear-to-l from-paper via-paper/75 via-45% to-paper/0" />
        <div className="absolute inset-0 bg-linear-to-b from-paper via-paper/80 via-20% to-paper/0 to-60%" />
      </div>
      {/* велика спіраль з логотипа фоном: жирна лінія, світло-бежева, ледь помітна */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-2/3 -z-10 -translate-y-1/2 md:-right-12">
        <Spiral strokeWidth={0.9} className="size-yantra text-accent-soft opacity-50 blur-sm md:opacity-35" />
      </div>
      <div className="grid items-center gap-10 pt-section-sm lg:grid-cols-2 lg:gap-16 lg:pt-16 xl:gap-24">
        {/* фото в світлій рамці-паспарту з м'якою тінню; підпис під ним */}
        <figure className="flex w-full max-w-md flex-col items-center gap-5 lg:justify-self-center">
          <div className="group relative aspect-3/4 w-full overflow-hidden border-6 border-paper shadow-photo ring-1 ring-line/40">
            <Image
              src="/images/about-photo.jpg"
              alt="Фото провідниці консультацій Artha & Earth"
              fill
              priority
              sizes="(min-width: 1024px) 32vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>
          <figcaption className="text-center text-micro font-medium uppercase text-ink-on-paper-soft">
            Паломництво · Бадрінатх · Індія · червень 2026
          </figcaption>
        </figure>

        <div className="max-w-lead">
          <Text variant="eyebrow" onPaper>
            Про мене
          </Text>
          <Text variant="heading" as="h1" onPaper id="about-title" className="mt-3">
            Знання, прожиті на власному досвіді.
          </Text>
          <Text variant="lead" onPaper className="mt-8">
            Ведичні науки я почала вивчати у 2007 році, а з 2018 року навчаюся під керівництвом мого Вчителя — Шиви Ваккья Сіддха Баби.
          </Text>
          <Text variant="body" onPaper className="mt-4 text-ink-on-paper-soft">
            Сьогодні я застосовую ці знання не лише у власному житті, а й допомагаю іншим людям краще зрозуміти себе,
            розкрити свій потенціал і знайти свій шлях.
          </Text>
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
    </section>
  );
}
