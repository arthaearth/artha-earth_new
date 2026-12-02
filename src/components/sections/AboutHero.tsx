import Image from "next/image";
import { Spiral } from "../decor/Spiral";
import { Divider } from "../ui/Divider";
import { Text } from "../ui/Text";

const FACTS = [
  "З 2015 року вивчаю ведичні науки під керівництвом Вчителя",
  "Джйотіш, нумерологія, Аюрведа, Хатха-йога, Васту Шастра, Німітта Шастра",
  "Консультації онлайн, 60–90 хвилин",
];


/** Перший екран сторінки «Про мене»: фото в рамці з розмитим лісом на тлі акварельних сосен; справа заголовок, текст і короткі факти. */
export function AboutHero() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative isolate overflow-hidden bg-paper px-gutter-sm pb-section-sm pt-header md:px-gutter-md lg:pb-section xl:px-gutter"
    >
      {/* акварельні сосни по всьому екрану: розмиті, світлі, зверху розчиняються в беж */}
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className="object-cover object-bottom opacity-25 mix-blend-multiply saturate-85 blur-xs" />
        <div className="absolute inset-0 bg-linear-to-b from-paper via-paper/85 via-30% to-paper/0 to-75%" />
        <div className="absolute inset-0 bg-linear-to-t from-paper/50 to-paper/0 to-40%" />
      </div>
      <div className="grid items-center gap-10 pt-section-sm lg:grid-cols-2 lg:gap-16 lg:pt-16 xl:gap-24">
        {/* рамка: розмитий ліс, верх розчиняється в беж; у центрі фото з маркою-спіраллю, унизу підпис */}
        <div className="relative flex aspect-portrait w-full max-w-lg items-center justify-center lg:justify-self-end">
          <div aria-hidden="true" className="fade-top absolute inset-0 overflow-hidden bg-paper-deep">
            <Image src="/images/hero-forest.jpg" alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover opacity-35 mix-blend-multiply blur-xs" />
            {/* зелено-коричнева заливка: світліша за темний ліс, але тепла */}
            <div className="absolute inset-0 bg-linear-to-b from-ink-muted/30 via-ink-on-paper-soft/30 to-accent-deep/70" />
          </div>
          <div className="relative aspect-3/4 w-2/3">
            <Image
              src="/images/about-photo.jpg"
              alt="Фото провідниці консультацій Artha & Earth"
              fill
              priority
              sizes="(min-width: 1024px) 26vw, 66vw"
              className="object-cover"
            />
            {/* марка з логотипа: ніжна коричнева спіраль у кутку фото */}
            <Spiral className="absolute bottom-3 right-3 size-12 text-accent-deep opacity-70 md:size-14" />
          </div>
          <p className="absolute inset-x-4 bottom-5 text-center text-micro font-medium uppercase text-ink">
            Паломництво · Бадрінатх · Індія · червень 2025
          </p>
        </div>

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
