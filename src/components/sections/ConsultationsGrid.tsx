"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { DIRECTIONS_BY_LANG } from "../../lib/booking";
import { localePath, type Lang } from "@/i18n";
import { SectionEdge } from "../decor/SectionEdge";
import { Spiral } from "../decor/Spiral";
import { GoldIcon, GoldIconDefs, type GoldIconName } from "../decor/GoldIcon";
import { Button } from "../ui/Button";
import { Divider } from "../ui/Divider";
import { Text } from "../ui/Text";
import { IntroSequence } from "../motion/IntroSequence";

/** Назви збігаються зі списком напрямів форми (DIRECTIONS), щоб «Обрати напрям» підставляв його у форму. */
type Topics = { label: string; items: string[]; note?: string };
type Card = { icon: GoldIconName; text: string; tags?: string; format: string; price: string; topics?: Topics };
const CARDS_UK: Card[] = [
  {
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
    icon: "sun",
    text: "Формат для одного короткого запиту, коли потрібна швидка відповідь або орієнтир щодо конкретного питання (робити / не робити, їхати / не їхати тощо).",
    tags: "Питання будь-якої життєвої сфери · Відповідь на пошту так/ні",
    format: "Відповідь «так» або «ні» протягом 6 годин", price: "25 €",
  },
  {
    icon: "pen",
    text: "Відповідь на одне конкретне запитання з коротким письмовим коментарем, до якого можна повернутися згодом.",
    tags: "Питання будь-якої життєвої сфери · Відповідь на пошту так/ні з коментарем",
    format: "Відповідь із коментарем протягом 24 годин", price: "40 €",
  },
];

const MORE_RU = "Подробнее";
const CARDS_RU: Card[] = [
  {
    icon: "compass",
    text: "Когда перед вами стоит важный выбор или вы переживаете период перемен: понимание обстоятельств, оценка перспектив и выбор благоприятного времени.",
    tags: "Карьера · Финансы · Переезд · Новые начинания · Выбор благоприятного времени",
    format: "Онлайн · 60–90 минут", price: "100 €",
    topics: {
      label: MORE_RU,
      items: [
        "любые вопросы, связанные с работой и карьерой",
        "смена работы",
        "переезд человека или смена места жительства",
        "целесообразность поездок и их безопасность",
        "выбор наиболее благоприятного времени для важных дел",
        "рекомендации по выбору имени для ребёнка",
        "определение благоприятных цветов, чисел, дней недели",
        "рекомендации по организации образа жизни и поведения в разных ситуациях",
        "покупка автомобиля и других транспортных средств",
        "и многое другое",
      ],
    },
  },
  {
    icon: "moon",
    text: "Совместимость, причины недопонимания, закономерности и перспективы развития отношений.",
    tags: "Любовь и брак · Совместимость партнёров · Выбор даты свадьбы · Развод · Родители и дети · Деловое партнёрство",
    format: "Онлайн · 60–90 минут", price: "100 €",
    topics: {
      label: MORE_RU,
      items: [
        "Анализ совместимости партнёров.",
        "Перспективы развития отношений.",
        "Периоды знакомства и создания семьи.",
        "Выбор благоприятной даты заключения брака.",
        "Выбор времени для важного разговора или примирения.",
        "Кризисные периоды в отношениях.",
        "Развод и выбор времени для юридических процедур.",
        "Повторяющиеся сценарии во взаимоотношениях.",
        "Отношения между родителями и детьми.",
        "Взаимоотношения с родственниками.",
        "Деловое партнёрство и совместимость.",
        "Выбор благоприятного времени для переговоров.",
        "И многое другое.",
      ],
    },
  },
  {
    icon: "home",
    text: "Организация пространства с учётом сторон света, пяти первоэлементов, пропорций, расположения и функционального назначения помещений.",
    tags: "Офисные и жилые помещения",
    format: "Онлайн по плану дома или квартиры", price: "150 €",
    topics: {
      label: MORE_RU,
      items: [
        "Выбор земельного участка, дома или квартиры.",
        "Анализ жилого и коммерческого пространства.",
        "Планирование дома на этапе проектирования.",
        "Расположение комнат и функциональных зон.",
        "Организация спальни, кухни, детской комнаты и рабочего места.",
        "Выбор цветов, материалов и элементов интерьера.",
        "Расположение мебели, зеркал и источников освещения.",
        "Организация офиса и пространства для бизнеса.",
        "Выявление дисбалансов пространства в соответствии с принципами Васту.",
        "Коррекция существующего пространства без масштабной перепланировки.",
        "И многое другое.",
      ],
      note: "Консультация проводится онлайн на основе плана помещения, его ориентации по сторонам света и фотографий.",
    },
  },
  {
    icon: "leaf",
    text: "Рекомендации по питанию, режиму дня, физической активности и ежедневным практикам в соответствии с принципами Аюрведы.",
    tags: "Индивидуальные и сезонные рекомендации · Уход за телом",
    format: "Онлайн · 60–90 минут", price: "50 €",
    topics: {
      label: MORE_RU,
      items: [
        "Определение индивидуальной конституции.",
        "Анализ текущего состояния дош.",
        "Индивидуальные рекомендации по питанию.",
        "Выбор продуктов, специй и способов приготовления пищи.",
        "Организация режима дня.",
        "Адаптация питания и образа жизни к сезонным изменениям.",
        "Режим сна, отдыха и физической активности.",
        "Ежедневные аюрведические процедуры и уход за телом.",
        "Формирование привычек для поддержания хорошего самочувствия.",
        "И многое другое.",
      ],
    },
  },
  {
    icon: "sun",
    text: "Формат для одного короткого запроса, когда нужен быстрый ответ или ориентир по конкретному вопросу (делать / не делать, ехать / не ехать и т. п.).",
    tags: "Вопрос из любой жизненной сферы · Ответ на почту да/нет",
    format: "Ответ «да» или «нет» в течение 6 часов", price: "25 €",
  },
  {
    icon: "pen",
    text: "Ответ на один конкретный вопрос с коротким письменным комментарием, к которому можно вернуться позже.",
    tags: "Вопрос из любой жизненной сферы · Ответ на почту да/нет с комментарием",
    format: "Ответ с комментарием в течение 24 часов", price: "40 €",
  },
];

const TEXT = {
  uk: { eyebrow: "Консультації", title: "Напрями консультацій", choose: "Обрати напрям", cards: CARDS_UK },
  ru: { eyebrow: "Консультации", title: "Направления консультаций", choose: "Выбрать направление", cards: CARDS_RU },
};

/** На мобільній у кожній картці свій фрагмент лісу: різний зсув і дзеркало, щоб сосни не повторювалися. */
const FOREST = [
  "object-right-bottom",
  "object-left-bottom -scale-x-100",
  "object-bottom scale-150 origin-bottom",
  "object-left -scale-x-100 scale-125 origin-bottom-right",
  "object-right scale-125 origin-bottom-left",
  "object-center -scale-x-100 scale-150 origin-bottom",
];

/** Сторінка «Консультації»: шість напрямів обʼємними картками, у кожної «Дізнатися більше» та «Обрати напрям» (веде до форми запису). */
export function ConsultationsGrid({ lang, embedded = false }: { lang: Lang; embedded?: boolean }) {
  const t = TEXT[lang];
  const titles = DIRECTIONS_BY_LANG[lang];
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
  // на головній блок нижче першого екрана й з'являється при прокручуванні, на власній сторінці це перший екран
  const head = (role: string, reveal: string) => (embedded ? { "data-reveal": reveal } : { "data-intro": role });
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

      <IntroSequence enabled={!embedded}>
        <div className="pt-8 md:pt-section-sm lg:pt-16">
          <Text variant="eyebrow" {...head("label", "slide")}>{t.eyebrow}</Text>
          <Text variant="heading" as={embedded ? "h2" : "h1"} id="services-title" className="mt-3" {...head("title", "title")}>
            {t.title}
          </Text>
          <Divider className="mt-6 max-w-56" {...head("divider", "draw")} />
        </div>
      </IntroSequence>

      <ul className={["mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-6 lg:gap-8", openTopics ? "items-start" : ""].join(" ")}>
        {t.cards.map((c, i) => {
          const d = { ...c, title: titles[i] as string };
          return (
            <li key={d.title} data-reveal="slide" className={["flex md:col-span-1 lg:col-span-2"].join(" ")}>
              <article
                className={[
                  "group/card card-glass relative isolate flex w-full flex-col rounded-card p-6 shadow-card-emboss transition-transform duration-300 ease-out hover:-translate-y-1 focus-within:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:focus-within:translate-y-0 md:p-8",
                ].join(" ")}
              >
                {/* на мобільній у кожній картці свої ялини внизу: скло лишається, ліс проступає крізь нього */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-card lg:hidden">
                  <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className={["object-cover opacity-70", FOREST[i % FOREST.length]].join(" ")} />
                  <div className="absolute inset-0 bg-linear-to-b from-canvas via-canvas/60 to-canvas/10" />
                </div>
                <span aria-hidden="true" className="absolute right-5 top-5 font-display text-title italic text-line/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span aria-hidden="true" className="medallion flex size-12 items-center justify-center rounded-full shadow-medallion transition-shadow duration-300 group-hover/card:shadow-medallion-glow group-focus-within/card:shadow-medallion-glow motion-reduce:transition-none">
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
                      <span aria-hidden="true" className="transition-transform motion-reduce:transition-none group-open:rotate-180">⌄</span>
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
                  <Button size="sm" href={`${localePath(lang)}?direction=${encodeURIComponent(d.title)}#booking`} withArrow className="w-full">
                    {t.choose}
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
