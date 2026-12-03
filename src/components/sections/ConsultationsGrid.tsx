"use client";

import Image from "next/image";
import { useState } from "react";
import { DIRECTIONS } from "../../lib/booking";
import { SectionEdge } from "../decor/SectionEdge";
import { GoldIcon, GoldIconDefs, type GoldIconName } from "../decor/GoldIcon";
import { Button } from "../ui/Button";
import { Divider } from "../ui/Divider";
import { Text } from "../ui/Text";

/** Назви збігаються зі списком напрямів форми (DIRECTIONS), щоб «Обрати напрям» підставляв його у форму. */
const CARDS: { title: (typeof DIRECTIONS)[number]; icon: GoldIconName; text: string; more: string }[] = [
  {
    title: DIRECTIONS[0],
    icon: "compass",
    text: "Коли потрібно розібратися в ситуації, побачити можливі варіанти розвитку подій, краще зрозуміти причини того, що відбувається, та прийняти більш усвідомлене рішення.",
    more: "Онлайн · 60–90 хвилин · 100 €",
  },
  {
    title: DIRECTIONS[1],
    icon: "moon",
    text: "Для питань про взаємини, емоційні труднощі, непорозуміння, важливі вибори у партнерстві або бажання глибше побачити динаміку стосунків.",
    more: "Онлайн · 60–90 хвилин · 100 €",
  },
  {
    title: DIRECTIONS[2],
    icon: "home",
    text: "Для запитів про простір дому чи квартири, його вплив на самопочуття, сон, стосунки та загальну гармонію життя.",
    more: "Онлайн за планом дому чи квартири · 150 €",
  },
  {
    title: DIRECTIONS[3],
    icon: "leaf",
    text: "Для м'яких рекомендацій щодо способу життя, режиму та харчування відповідно до вашої природи й поточного стану.",
    more: "Онлайн · 60–90 хвилин · 50 €",
  },
  {
    title: DIRECTIONS[4],
    icon: "sun",
    text: "Формат для одного короткого запиту, коли потрібна швидка відповідь або орієнтир щодо конкретного питання.",
    more: "Відповідь «так» або «ні» · 25 €",
  },
  {
    title: DIRECTIONS[5],
    icon: "pen",
    text: "Відповідь на одне конкретне запитання з коротким письмовим коментарем, до якого можна повернутися згодом.",
    more: "Письмова відповідь із коротким коментарем · 40 €",
  },
];

/** Сторінка «Консультації»: шість напрямів обʼємними картками, у кожної «Дізнатися більше» та «Обрати напрям» (веде до форми запису). */
export function ConsultationsGrid({ embedded = false }: { embedded?: boolean }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className={[
        "relative isolate flex min-h-view flex-col justify-center overflow-hidden bg-canvas px-gutter-sm pb-section-sm md:px-gutter-md lg:pb-section xl:px-gutter",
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

      <div className="pt-section-sm text-center lg:pt-16">
        <Text variant="eyebrow">Простір для вашого запиту</Text>
        <Text variant="heading" as={embedded ? "h2" : "h1"} id="services-title" className="mt-3">
          Напрями консультацій
        </Text>
        <Divider className="mx-auto mt-6 max-w-40" />
        <Text variant="lead" className="mx-auto mt-6 max-w-lead">
          Кожна консультація — це простір для уважного розгляду вашого запиту. Ви можете обрати напрям залежно від теми,
          яка зараз для вас найважливіша.
        </Text>
      </div>

      <ul className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-6 lg:gap-8">
        {CARDS.map((d, i) => {
          const expanded = open === d.title;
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
                {expanded && (
                  <p id={`more-${i}`} className="mt-4 text-caption font-medium uppercase text-accent-bright">
                    {d.more}
                  </p>
                )}
                <div className="mt-auto flex flex-col gap-3 pt-8">
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full"
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`more-${i}`}
                    onClick={() => setOpen(expanded ? null : d.title)}
                  >
                    {expanded ? "Згорнути" : "Дізнатися більше"}
                  </Button>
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
