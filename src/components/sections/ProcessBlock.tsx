import Image from "next/image";
import { SectionEdge } from "../decor/SectionEdge";
import { Divider } from "../ui/Divider";
import { Text } from "../ui/Text";
import type { Lang } from "@/i18n";

/** Кроки: заявка, зв’язок, підготовка, консультація. Тексти авторські. */
const STEPS_UK = [
  { n: "01", title: "Заявка", text: <>Оберіть напрям консультації, заповніть форму та коротко опишіть своє питання. Чим конкретніший запит, тим точніша відповідь.</> },
  { n: "02", title: "Зв’язок", text: <>Після отримання заявки я особисто зв’яжуся з вами для узгодження дати, часу та способу оплати.</> },
  {
    n: "03",
    title: "Підготовка",
    text: <>Залежно від напряму знадобляться <strong className="font-semibold">дата, час і місце народження</strong> або інші дані для аналізу.</>,
    note: "Не знаєте точного часу? Вкажіть орієнтовний і зазначте це в коментарі до заявки.",
  },
  { n: "04", title: "Консультація", text: <>Проходить онлайн і триває <strong className="font-semibold">до 90 хвилин</strong>. Для Прашни відповідь надходить електронною поштою.</> },
] as const;

const STEPS_RU = [
  { n: "01", title: "Заявка", text: <>Выберите направление консультации, заполните форму и коротко опишите свой вопрос. Чем конкретнее запрос, тем точнее ответ.</> },
  { n: "02", title: "Связь", text: <>После получения заявки я лично свяжусь с вами для согласования даты, времени и способа оплаты.</> },
  {
    n: "03",
    title: "Подготовка",
    text: <>В зависимости от направления понадобятся <strong className="font-semibold">дата, время и место рождения</strong> или другие данные для анализа.</>,
    note: "Не знаете точного времени? Укажите примерное и отметьте это в комментарии к заявке.",
  },
  { n: "04", title: "Консультация", text: <>Проходит онлайн и длится <strong className="font-semibold">до 90 минут</strong>. Для Прашны ответ приходит по электронной почте.</> },
] as const;

const TEXT = {
  uk: { title: "Як проходить консультація", cta: "Залишити заявку", steps: STEPS_UK },
  ru: { title: "Как проходит консультация", cta: "Оставить заявку", steps: STEPS_RU },
};

/** Блок «Як проходить консультація»: беж, чотири кроки із золотою нумерацією. */
export function ProcessBlock({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="relative isolate scroll-mt-header-compact overflow-hidden bg-paper px-gutter-sm pb-18 pt-8 md:px-gutter-md md:pb-26 md:pt-16 xl:px-gutter"
    >
      {/* акварельні сосни на беж, як у «Про мене»: розчиняються до тексту */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className="object-cover object-left-bottom opacity-35 mix-blend-multiply sepia saturate-300 brightness-150 contrast-50 lg:opacity-60" />
        <div className="absolute inset-0 bg-linear-to-l from-paper via-paper/75 via-45% to-paper/0" />
        <div className="absolute inset-0 bg-linear-to-r from-paper/55 via-paper/25 via-35% to-paper/0 to-55%" />
        <div className="absolute inset-0 bg-linear-to-b from-paper via-paper/80 via-15% to-paper/0 to-45%" />
      </div>
      <div>
        <Text variant="heading" as="h2" onPaper id="process-title" data-reveal="slide">{t.title}</Text>
        <ol className="mt-8 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {t.steps.map((s, i) => (
            <li key={s.n} data-reveal="slide" data-reveal-order={i}>
              <Divider onPaper data-reveal="draw" />
              <span className="mt-5 block font-display text-heading-sm italic text-accent-deep text-etched">{s.n}</span>
              <h3 className="mt-2 font-display text-title font-medium italic text-accent-deep text-etched">{s.title}</h3>
              <p className="mt-3 text-body-sm font-medium text-ink-on-paper text-etched md:text-body">{s.text}</p>
              {"note" in s && <p className="mt-3 text-body-sm font-medium text-ink-on-paper text-etched">{s.note}</p>}
            </li>
          ))}
        </ol>
        <div className="mt-12">
          <a
            href="#booking"
            className="inline-flex min-h-touch items-center gap-2 text-body font-semibold text-accent-deep transition hover:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-deep"
          >
            <span className="underline underline-offset-8">{t.cta}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
      <SectionEdge to="canvas" />
    </section>
  );
}
