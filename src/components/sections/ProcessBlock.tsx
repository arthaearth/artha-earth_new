import { SectionEdge } from "../decor/SectionEdge";
import { Text } from "../ui/Text";

/** Кроки з плану сайту (відповіді 25, 26, 35): заявка, зв'язок, дані народження, консультація. Заголовки кроків можна правити. */
const STEPS = [
  { n: "01", title: "Заявка", text: "Оберіть напрям і залиште запит у формі нижче." },
  { n: "02", title: "Зв'язок", text: "Після заповнення форми я особисто зв'язуюся з вами, щоб узгодити деталі консультації." },
  { n: "03", title: "Дані", text: "Для консультації потрібні дата, точний час і місце народження." },
  { n: "04", title: "Консультація", text: "Онлайн, від години до півтори. Для Прашни відповідь на запитання надходить на пошту." },
] as const;

/** Блок «Як проходить консультація»: беж, чотири кроки із золотою нумерацією. */
export function ProcessBlock() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="relative isolate flex min-h-view scroll-mt-header-compact flex-col justify-center overflow-hidden bg-paper px-gutter-sm pb-24 md:px-gutter-md lg:pb-section xl:px-gutter"
    >
      <div className="pt-section-sm lg:pt-16">
        <Text variant="eyebrow" onPaper>Консультація</Text>
        <Text variant="heading" as="h2" onPaper id="process-title" className="mt-3">Як проходить консультація</Text>
        <ol className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((s) => (
            <li key={s.n} className="border-t border-line pt-5">
              <span className="block font-display text-heading-sm italic text-accent-deep">{s.n}</span>
              <h3 className="mt-2 font-display text-title font-medium italic text-ink-on-paper">{s.title}</h3>
              <p className="mt-3 text-body-sm text-ink-on-paper-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <SectionEdge to="canvas" />
    </section>
  );
}
