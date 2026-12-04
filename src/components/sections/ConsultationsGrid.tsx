"use client";

import { useState } from "react";
import Image from "next/image";
import { DIRECTIONS } from "../../lib/booking";
import { SectionEdge } from "../decor/SectionEdge";
import { GoldIcon, GoldIconDefs, type GoldIconName } from "../decor/GoldIcon";
import { Button } from "../ui/Button";
import { Divider } from "../ui/Divider";
import { Text } from "../ui/Text";

/** Назви збігаються зі списком напрямів форми (DIRECTIONS), щоб «Обрати напрям» підставляв його у форму. */
const CARDS: { title: (typeof DIRECTIONS)[number]; icon: GoldIconName; text: string; format: string; price: string; topics?: string[] }[] = [
  {
    title: DIRECTIONS[0],
    icon: "compass",
    text: "Коли потрібно розібратися в ситуації, побачити можливі варіанти розвитку подій, краще зрозуміти причини того, що відбувається, та прийняти більш зважене рішення.",
    format: "Онлайн · 60–90 хвилин", price: "100 €",
    topics: [
      "будь-які питання, пов'язані з роботою та кар'єрою",
      "переїзд людини",
      "зміна місця проживання",
      "зміна роботи",
      "доцільність поїздок і їхня безпека",
      "стосунки між людьми",
      "вибір найсприятливішого часу для важливих справ",
      "рекомендації щодо вибору імені для дитини",
      "визначення сприятливих кольорів, чисел, днів тижня",
      "найголовніше — рекомендації щодо організації способу життя й поведінки в різних ситуаціях тощо",
      "купівля автомобіля та інших транспортних засобів",
      "і багато іншого",
    ],
  },
  {
    title: DIRECTIONS[1],
    icon: "moon",
    text: "Для питань про взаємини, емоційні труднощі, непорозуміння, важливі вибори у партнерстві або бажання глибше побачити динаміку стосунків.",
    format: "Онлайн · 60–90 хвилин", price: "100 €",
  },
  {
    title: DIRECTIONS[2],
    icon: "home",
    text: "Для запитів про простір дому чи квартири, його вплив на самопочуття, сон, стосунки та загальну гармонію життя.",
    format: "Онлайн за планом дому чи квартири", price: "150 €",
  },
  {
    title: DIRECTIONS[3],
    icon: "leaf",
    text: "Для м'яких рекомендацій щодо способу життя, режиму та харчування відповідно до вашої природи й поточного стану.",
    format: "Онлайн · 60–90 хвилин", price: "50 €",
  },
  {
    title: DIRECTIONS[4],
    icon: "sun",
    text: "Формат для одного короткого запиту, коли потрібна швидка відповідь або орієнтир щодо конкретного питання.",
    format: "Відповідь «так» або «ні»", price: "25 €",
  },
  {
    title: DIRECTIONS[5],
    icon: "pen",
    text: "Відповідь на одне конкретне запитання з коротким письмовим коментарем, до якого можна повернутися згодом.",
    format: "Письмова відповідь із коротким коментарем", price: "40 €",
  },
];

/** Сторінка «Консультації»: шість напрямів обʼємними картками, у кожної «Дізнатися більше» та «Обрати напрям» (веде до форми запису). */
export function ConsultationsGrid({ embedded = false }: { embedded?: boolean }) {
  const [topicsOpen, setTopicsOpen] = useState(false);
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className={[
        "relative isolate flex min-h-view flex-col justify-center overflow-hidden bg-canvas px-gutter-sm pb-22 md:px-gutter-md md:pb-26 xl:px-gutter",
        embedded ? "scroll-mt-header-compact" : "pt-header",
      ].join(" ")}
    >
      {embedded && <SectionEdge to="paper" />}
      <GoldIconDefs />
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className="object-cover opacity-60" />
        <div className="absolute inset-0 bg-linear-to-b from-canvas-deep/80 via-canvas/70 to-canvas" />
        <div className="absolute inset-0 bg-linear-to-r from-canvas-deep/70 via-canvas/30 to-canvas/0" />
        {/* верх блоку збігається з кольором хвилі над ним, без темної смуги */}
        <div className="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-canvas to-canvas/0" />
      </div>

      <div className="pt-section-sm lg:pt-16">
        <Text variant="eyebrow">Простір для вашого запиту</Text>
        <Text variant="heading" as={embedded ? "h2" : "h1"} id="services-title" className="mt-3">
          Напрями консультацій
        </Text>
        <Divider className="mt-6 max-w-40" />
        <Text variant="lead" className="mt-6">
          Кожна консультація — це уважний розгляд вашого запиту. Ви можете обрати напрям залежно від теми,
          яка зараз для вас найважливіша.
        </Text>
      </div>

      <ul className={["mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-6 lg:gap-8", topicsOpen ? "items-start" : ""].join(" ")}>
        {CARDS.map((d, i) => {
          return (
            <li key={d.title} className={["flex md:col-span-1 lg:col-span-2"].join(" ")}>
              <article
                className={[
                  "card-emboss relative flex w-full flex-col rounded-card p-6 shadow-card-emboss transition-transform duration-300 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-8",
                ].join(" ")}
              >
                <span aria-hidden="true" className="absolute right-5 top-5 font-display text-title italic text-line/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span aria-hidden="true" className="medallion flex size-16 items-center justify-center rounded-full shadow-medallion">
                  <GoldIcon name={d.icon} className="size-9" />
                </span>
                <Text variant="title" as="h3" className="mt-6">
                  {d.title}
                </Text>
                <span aria-hidden="true" className="mt-4 block h-px w-12 bg-line" />
                <p className="mt-5 text-body-sm text-ink-soft md:text-body">{d.text}</p>
                {d.topics && (
                  <details className="group mt-4" open={topicsOpen} onToggle={(e) => setTopicsOpen(e.currentTarget.open)}>
                    <summary className="inline-flex min-h-touch cursor-pointer list-none items-center gap-2 text-body-sm font-medium text-accent-bright underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft">
                      Які питання розглядаємо
                      <span aria-hidden="true" className="transition-transform group-open:rotate-180">⌄</span>
                    </summary>
                    <ul className="mt-2 grid gap-2 text-body-sm text-ink-soft">
                      {d.topics.map((t) => (
                        <li key={t} className="flex gap-3">
                          <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-line" />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
                <div className="mt-auto pt-6">
                  <Divider />
                  <p className="mt-4 font-display text-heading-sm text-accent">{d.price}</p>
                  <p className="mt-1 text-caption font-medium uppercase text-accent-bright">{d.format}</p>
                </div>
                <div className="pt-6">
                  <Button size="sm" href={`/?direction=${encodeURIComponent(d.title)}#booking`} withArrow className="w-full">
                    Обрати напрям
                  </Button>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
