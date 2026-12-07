import type { BookingAction } from "@/lib/booking";
import { BookingForm } from "../forms/BookingForm";
import { SectionEdge } from "../decor/SectionEdge";
import { Section } from "./Section";
import { Divider } from "../ui/Divider";
import { Text } from "../ui/Text";
import { localePath, type Lang } from "@/i18n";

const PRICES_RU = [
  { name: "Жизненные решения · Отношения", price: "100 €", note: "Онлайн · 60–90 минут" },
  { name: "Дом (Васту)", price: "150 €", note: "Онлайн по плану дома или квартиры" },
  { name: "Питание и образ жизни (Аюрведа)", price: "50 €", note: "Онлайн · 60–90 минут" },
  { name: "Прашна · да/нет", price: "25 €", note: "Ответ «да» или «нет» в течение 6 часов" },
  { name: "Прашна · с комментарием", price: "40 €", note: "Ответ с комментарием в течение 24 часов" },
];

const PRICES_UK = [
  { name: "Життєві рішення · Стосунки", price: "100 €", note: "Онлайн · 60–90 хвилин" },
  { name: "Дім (Васту)", price: "150 €", note: "Онлайн за планом дому чи квартири" },
  { name: "Харчування та спосіб життя (Аюрведа)", price: "50 €", note: "Онлайн · 60–90 хвилин" },
  { name: "Прашна · так/ні", price: "25 €", note: "Відповідь «так» або «ні» протягом 6 годин" },
  { name: "Прашна · з коментарем", price: "40 €", note: "Відповідь із коментарем протягом 24 годин" },
];

const TEXT = {
  uk: { eyebrow: "Записатися на консультацію", title: "Почнімо з вашого запиту", intro: "Розкажіть, що вас хвилює або в чому ви прагнете знайти ясність.", quote: "«Кожне питання і відповідь приходять у свій час»", other: "Зручніше іншим способом?", all: "Усі способи зв’язку", prices: PRICES_UK },
  ru: { eyebrow: "Записаться на консультацию", title: "Начнём с вашего запроса", intro: "Расскажите, что вас волнует или в чём вы стремитесь найти ясность.", quote: "«Каждый вопрос и ответ приходят в своё время»", other: "Удобнее другим способом?", all: "Все способы связи", prices: PRICES_RU },
} satisfies Record<Lang, object>;

/** Блок 5 головної: «Записатися на консультацію». Бежевий фон, зліва заголовок і текст, справа форма. Контакти окремим блоком нижче. */
export function BookingBlock({ lang, action }: { lang: Lang; action: BookingAction }) {
  const t = TEXT[lang];
  return (
    <Section
      id="booking"
      tone="paper"
      className="min-h-view pb-18 pt-8 md:pb-26 md:pt-16 lg:pb-26 lg:pt-16" edge={<SectionEdge to="canvas" />}
      fog
      split
      eyebrow={t.eyebrow}
      title={t.title}
      intro={
        <div className="relative">
          {/* локальний туман: ялина за цим текстом розчиняється в дымці */}
          <div aria-hidden="true" className="absolute -inset-x-20 -inset-y-14 -z-10 hidden bg-radial from-paper/90 via-paper/60 via-35% to-paper/0 to-70% lg:block" />
          <Text variant="lead" onPaper className="max-w-lead">
            {t.intro}
          </Text>
          <Divider className="my-8 max-w-lead" />
          <dl className="grid max-w-lead grid-cols-2 gap-x-8 gap-y-6">
            {t.prices.map((p) => (
              <div key={p.name}>
                <dt className="text-caption font-medium uppercase text-accent-deep text-etched">{p.name}</dt>
                <dd className="mt-1 font-display text-title text-ink-on-paper text-etched">{p.price}</dd>
                <dd className="text-body-sm font-medium text-ink-on-paper text-etched">{p.note}</dd>
              </div>
            ))}
          </dl>
          <Divider className="my-8 max-w-lead" />
          <Text variant="quote" onPaper className="max-w-lead">{t.quote}</Text>
        </div>
      }
    >
      <BookingForm action={action} />
      <p className="mt-10 text-body-sm font-medium text-ink-on-paper-soft">
        {t.other}{" "}
        <a
          href={localePath(lang, "/contact")}
          className="font-semibold text-accent-deep hover:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-deep"
        >
          <span className="underline underline-offset-4">{t.all}</span> <span aria-hidden="true">→</span>
        </a>
      </p>
    </Section>
  );
}
