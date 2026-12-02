import Image from "next/image";
import { Divider } from "../ui/Divider";
import { Text } from "../ui/Text";

const FACTS = [
  "З 2015 року вивчаю ведичні науки під керівництвом Вчителя",
  "Джйотіш, нумерологія, Аюрведа, Хатха-йога, Васту Шастра, Німітта Шастра",
  "Консультації онлайн, 60–90 хвилин",
];


/** Перший екран сторінки «Про мене»: фото в світлій рамці на тлі акварельних сосен; справа заголовок, текст і короткі факти. */
export function AboutHero() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative isolate overflow-hidden bg-paper px-gutter-sm pb-section-sm pt-header md:px-gutter-md lg:pb-section xl:px-gutter"
    >
      {/* акварельні сосни фоном: найвиразніші зліва, до тексту справа розчиняються в беж */}
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className="object-cover object-left-bottom opacity-30 mix-blend-multiply saturate-85" />
        <div className="absolute inset-0 bg-linear-to-l from-paper via-paper/80 via-45% to-paper/0" />
        <div className="absolute inset-0 bg-linear-to-b from-paper via-paper/80 via-20% to-paper/0 to-60%" />
      </div>
      <div className="grid items-center gap-10 pt-section-sm lg:grid-cols-2 lg:gap-16 lg:pt-16 xl:gap-24">
        {/* фото в світлій рамці-паспарту з м'якою тінню; підпис під ним */}
        <figure className="flex w-full max-w-md flex-col items-center gap-5 lg:justify-self-end">
          <div className="relative aspect-3/4 w-full border-6 border-paper shadow-photo ring-1 ring-line/40">
            <Image
              src="/images/about-photo.jpg"
              alt="Фото провідниці консультацій Artha & Earth"
              fill
              priority
              sizes="(min-width: 1024px) 32vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="text-center text-micro font-medium uppercase text-ink-on-paper-soft">
            Паломництво · Бадрінатх · Індія · червень 2025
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
            Мій шлях вивчення Ведичних наук розпочався у 2015 році під керівництвом мого Вчителя — Шиви Ваккья Сіддха Баби.
          </Text>
          <Text variant="body" onPaper className="mt-4 text-ink-on-paper-soft">
            Сьогодні я застосовую ці знання не лише у власному житті, а й допомагаю іншим людям краще зрозуміти себе,
            розкрити свій потенціал і знайти свій шлях.
          </Text>
          <Divider className="my-8" />
          <ul className="grid gap-4">
            {FACTS.map((f) => (
              <li key={f} className="flex gap-4 text-body-sm text-ink-on-paper-soft">
                <span aria-hidden="true" className="text-accent">
                  ✦
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
