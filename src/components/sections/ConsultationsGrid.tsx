"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { DIRECTIONS } from "../../lib/booking";
import { SectionEdge } from "../decor/SectionEdge";
import { Spiral } from "../decor/Spiral";
import { GoldIcon, GoldIconDefs, type GoldIconName } from "../decor/GoldIcon";
import { Button } from "../ui/Button";
import { Divider } from "../ui/Divider";
import { Text } from "../ui/Text";

/** Назви збігаються зі списком напрямів форми (DIRECTIONS), щоб «Обрати напрям» підставляв його у форму. */
type Topics = { label: string; items: string[]; note?: string };
const CARDS: { title: (typeof DIRECTIONS)[number]; icon: GoldIconName; text: string; tags?: string; format: string; price: string; topics?: Topics }[] = [
  {
    title: DIRECTIONS[0],
    icon: "compass",
    text: "Коли перед вами стоїть важливий вибір або ви переживаєте період змін: розуміння обставин, оцінка перспектив і вибір сприятливого часу.",
    tags: "Кар’єра · Фінанси · Переїзд · Нові починання · Вибір сприятливого часу",
    format: "Онлайн · 60–90 хвилин", price: "100 €",
    topics: {
      label: "Детальніше",
      items: [
        "будь-які питання, пов'язані з роботою та кар'єрою",
        "зміна роботи",
        "переїзд людини або зміна місця проживання",
        "доцільність поїздок і їхня безпека",
        "вибір найсприятливішого часу для важливих справ",
        "рекомендації щодо вибору імені для дитини",
        "визначення сприятливих кольорів, чисел, днів тижня",
        "рекомендації щодо організації способу життя й поведінки в різних ситуаціях",
        "купівля автомобіля та інших транспортних засобів",
        "і багато іншого",
      ],
    },
  },
  {
    title: DIRECTIONS[1],
    icon: "moon",
    text: "Сумісність, причини непорозумінь, закономірності та перспективи розвитку взаємин.",
    tags: "Любов і шлюб · Сумісність партнерів · Вибір дати весілля · Розлучення · Батьки та діти · Ділове партнерство",
    format: "Онлайн · 60–90 хвилин", price: "100 €",
    topics: {
      label: "Детальніше",
      items: [
        "Аналіз сумісності партнерів.",
        "Перспективи розвитку стосунків.",
        "Періоди знайомства та створення сім’ї.",
        "Вибір сприятливої дати укладення шлюбу.",
        "Вибір часу для важливої розмови або примирення.",
        "Кризові періоди у стосунках.",
        "Розлучення та вибір часу для юридичних процедур.",
        "Повторювані сценарії у взаєминах.",
        "Стосунки між батьками та дітьми.",
        "Взаємини з родичами.",
        "Ділове партнерство та сумісність.",
        "Вибір сприятливого часу для переговорів.",
        "І багато іншого.",
      ],
    },
  },
  {
    title: DIRECTIONS[2],
    icon: "home",
    text: "Організація простору з урахуванням сторін світу, п’яти першоелементів, пропорцій, розташування та функціонального призначення приміщень.",
    tags: "Офісні та житлові приміщення",
    format: "Онлайн за планом дому чи квартири", price: "150 €",
    topics: {
      label: "Детальніше",
      items: [
        "Вибір земельної ділянки, будинку або квартири.",
        "Аналіз житлового та комерційного простору.",
        "Планування будинку на етапі проєктування.",
        "Розташування кімнат та функціональних зон.",
        "Організація спальні, кухні, дитячої кімнати та робочого місця.",
        "Вибір кольорів, матеріалів та елементів інтер’єру.",
        "Розташування меблів, дзеркал та джерел освітлення.",
        "Організація офісу та простору для бізнесу.",
        "Виявлення дисбалансів простору відповідно до принципів Васту.",
        "Корекція наявного простору без масштабного перепланування.",
        "І багато іншого.",
      ],
      note: "Консультація проводиться онлайн на основі плану приміщення, його орієнтації за сторонами світу та фотографій.",
    },
  },
  {
    title: DIRECTIONS[3],
    icon: "leaf",
    text: "Рекомендації щодо харчування, режиму дня, фізичної активності та щоденних практик відповідно до принципів Аюрведи.",
    tags: "Індивідуальні та сезонні рекомендації · Догляд за тілом",
    format: "Онлайн · 60–90 хвилин", price: "50 €",
    topics: {
      label: "Детальніше",
      items: [
        "Визначення індивідуальної конституції.",
        "Аналіз поточного стану дош.",
        "Індивідуальні рекомендації щодо харчування.",
        "Вибір продуктів, спецій та способів приготування їжі.",
        "Організація режиму дня.",
        "Адаптація харчування та способу життя до сезонних змін.",
        "Режим сну, відпочинку та фізичної активності.",
        "Щоденні аюрведичні процедури та догляд за тілом.",
        "Формування звичок для підтримки гарного самопочуття.",
        "І багато іншого.",
      ],
    },
  },
  {
    title: DIRECTIONS[4],
    icon: "sun",
    text: "Формат для одного короткого запиту, коли потрібна швидка відповідь або орієнтир щодо конкретного питання (робити / не робити, їхати / не їхати тощо).",
    tags: "Питання будь-якої життєвої сфери · Відповідь на пошту так/ні",
    format: "Відповідь «так» або «ні» протягом 6 годин", price: "25 €",
  },
  {
    title: DIRECTIONS[5],
    icon: "pen",
    text: "Відповідь на одне конкретне запитання з коротким письмовим коментарем, до якого можна повернутися згодом.",
    tags: "Питання будь-якої життєвої сфери · Відповідь на пошту так/ні з коментарем",
    format: "Відповідь із коментарем протягом 24 годин", price: "40 €",
  },
];

/** Сторінка «Консультації»: шість напрямів обʼємними картками, у кожної «Дізнатися більше» та «Обрати напрям» (веде до форми запису). */
export function ConsultationsGrid({ embedded = false }: { embedded?: boolean }) {
  const [openTopics, setOpenTopics] = useState<string | null>(null);

  // після оновлення сторінки (і повернення з кешу браузера) усі «Детальніше» згорнуті: браузер міг відновити відкриті
  useEffect(() => {
    const collapse = () => {
      setOpenTopics(null);
      document.querySelectorAll<HTMLDetailsElement>("#services details[open]").forEach((d) => (d.open = false));
    };
    collapse();
    const onShow = (e: PageTransitionEvent) => e.persisted && collapse();
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className={[
        "relative isolate flex min-h-view flex-col justify-center overflow-hidden bg-canvas px-gutter-sm pb-18 md:px-gutter-md md:pb-26 xl:px-gutter",
        embedded ? "scroll-mt-header-compact" : "pt-header",
      ].join(" ")}
    >
      {embedded && <SectionEdge to="paper" />}
      <GoldIconDefs />
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {/* на мобільній ялини лежать унизу в природному масштабі, а не розтягуються на всю довжину блоку */}
        <div className="absolute inset-x-0 bottom-0 h-128 lg:inset-0 lg:h-auto">
          <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className="object-cover object-right-bottom opacity-90 lg:object-center" />
          <div className="absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-canvas to-canvas/0 lg:hidden" />
        </div>
        <div className="absolute inset-0 bg-linear-to-b from-canvas-deep/95 via-canvas/35 to-canvas/30 lg:to-canvas/80" />
        <div className="absolute inset-0 bg-linear-to-r from-canvas-deep/70 via-canvas/30 to-canvas/0" />
        <div className="absolute inset-x-0 top-0 h-72 bg-linear-to-b from-canvas-deep/70 to-canvas-deep/0" />
        {/* верх блоку збігається з кольором хвилі над ним, без темної смуги */}
        <div className="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-canvas to-canvas/0" />
      </div>

      <div className="pt-8 md:pt-section-sm lg:pt-16">
        <Text variant="eyebrow">Консультації</Text>
        <Text variant="heading" as={embedded ? "h2" : "h1"} id="services-title" className="mt-3">
          Напрями консультацій
        </Text>
        <Divider className="mt-6 max-w-56" />
      </div>

      <ul className={["mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-6 lg:gap-8", openTopics ? "items-start" : ""].join(" ")}>
        {CARDS.map((d, i) => {
          return (
            <li key={d.title} className={["flex md:col-span-1 lg:col-span-2"].join(" ")}>
              <article
                className={[
                  "card-glass relative isolate flex w-full flex-col rounded-card p-6 shadow-card-emboss transition-transform duration-300 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-8",
                ].join(" ")}
              >
                {/* на мобільній у кожній картці свої ялини внизу: скло лишається, ліс проступає крізь нього */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-card lg:hidden">
                  <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className="object-cover object-right-bottom opacity-70" />
                  <div className="absolute inset-0 bg-linear-to-b from-canvas via-canvas/60 to-canvas/10" />
                </div>
                <span aria-hidden="true" className="absolute right-5 top-5 font-display text-title italic text-line/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span aria-hidden="true" className="medallion flex size-12 items-center justify-center rounded-full shadow-medallion">
                  <GoldIcon name={d.icon} className="size-6" />
                </span>
                <Text variant="title" as="h3" className="mt-6">
                  {d.title.endsWith(" (Прашна)") ? (
                    <>
                      {d.title.replace(" (Прашна)", "")} <span className="block">(Прашна)</span>
                    </>
                  ) : (
                    d.title
                  )}
                </Text>
                <Divider className="mt-5 max-w-20" />
                <p className="mt-5 text-body-sm text-ink-soft text-lift md:text-body">{d.text}</p>
                {d.tags && <p className="mt-4 text-micro font-medium uppercase text-accent-bright">{d.tags}</p>}
                {d.topics && (
                  <details
                    className="group mt-auto pt-4"
                    open={openTopics === d.title}
                    onToggle={(e) => {
                      const isOpen = e.currentTarget.open;
                      setOpenTopics((cur) => (isOpen ? d.title : cur === d.title ? null : cur));
                    }}
                  >
                    <summary className="inline-flex min-h-touch cursor-pointer list-none items-center gap-2 text-body-sm font-medium text-accent-bright underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft">
                      {d.topics.label}
                      <span aria-hidden="true" className="transition-transform group-open:rotate-180">⌄</span>
                    </summary>
                    <ul className="mt-2 grid gap-2 text-body-sm text-ink-soft text-lift">
                      {d.topics.items.map((t) => (
                        <li key={t} className="flex gap-3">
                          <Spiral className="mt-1.5 size-4 shrink-0 text-line/60" strokeWidth={2} />
                          {t}
                        </li>
                      ))}
                    </ul>
                    {d.topics.note && <p className="mt-4 text-body-sm text-ink-soft text-lift">{d.topics.note}</p>}
                  </details>
                )}
                <div className={d.topics ? "pt-6" : "mt-auto pt-6"}>
                  <Divider />
                  <p className="mt-4 font-display text-heading-sm text-accent">{d.price}</p>
                  <p className="mt-1 text-micro font-medium uppercase text-accent-bright">{d.format}</p>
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
