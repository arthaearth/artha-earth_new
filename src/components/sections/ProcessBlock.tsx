import Image from "next/image";
import { SectionEdge } from "../decor/SectionEdge";
import { Button } from "../ui/Button";
import { Text } from "../ui/Text";

/** Кроки: заявка, зв’язок, підготовка, консультація. Тексти авторські. */
const STEPS = [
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

/** Блок «Як проходить консультація»: беж, чотири кроки із золотою нумерацією. */
export function ProcessBlock() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="relative isolate scroll-mt-header-compact overflow-hidden bg-paper px-gutter-sm pb-22 pt-16 md:px-gutter-md md:pb-26 xl:px-gutter"
    >
      {/* акварельні сосни на беж, як у «Про мене»: розчиняються до тексту */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className="object-cover object-left-bottom opacity-35 mix-blend-multiply sepia saturate-300 brightness-150 contrast-50 lg:opacity-60" />
        <div className="absolute inset-0 bg-linear-to-l from-paper via-paper/75 via-45% to-paper/0" />
        <div className="absolute inset-0 bg-linear-to-r from-paper/55 via-paper/25 via-35% to-paper/0 to-55%" />
        <div className="absolute inset-0 bg-linear-to-b from-paper via-paper/80 via-15% to-paper/0 to-45%" />
      </div>
      <div>
        <Text variant="eyebrow" onPaper>Консультація</Text>
        <Text variant="heading" as="h2" onPaper id="process-title" className="mt-3">Як проходить консультація</Text>
        <span aria-hidden="true" className="mt-6 block h-px w-full max-w-40 bg-linear-to-r from-line-deep via-line-deep/60 to-transparent" />
        <ol className="mt-8 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((s) => (
            <li key={s.n}>
              <span aria-hidden="true" className="block h-px w-full bg-linear-to-r from-transparent via-line-deep to-transparent" />
              <span className="mt-5 block font-display text-heading-sm italic text-accent-deep text-etched">{s.n}</span>
              <h3 className="mt-2 font-display text-title font-medium italic heading-letterpress">{s.title}</h3>
              <p className="mt-3 text-body-sm text-ink-on-paper text-etched md:text-body">{s.text}</p>
              {"note" in s && <p className="mt-3 text-body-sm text-ink-on-paper-soft text-etched">{s.note}</p>}
            </li>
          ))}
        </ol>
        <div className="mt-12">
          <Button size="sm" href="#booking" withArrow>Залишити заявку</Button>
        </div>
      </div>
      <SectionEdge to="canvas" />
    </section>
  );
}
