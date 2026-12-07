import Image from "next/image";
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
      className="relative isolate scroll-mt-header-compact overflow-hidden bg-paper px-gutter-sm pb-22 pt-16 md:px-gutter-md md:pb-26 xl:px-gutter"
    >
      {/* акварельні сосни на беж, як у «Про мене»: розчиняються до тексту */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className="object-cover object-left-bottom opacity-20 mix-blend-multiply sepia saturate-300 brightness-150 lg:opacity-30" />
        <div className="absolute inset-0 bg-linear-to-l from-paper via-paper/75 via-45% to-paper/0" />
        <div className="absolute inset-0 bg-linear-to-b from-paper via-paper/80 via-20% to-paper/0 to-60%" />
      </div>
      <div>
        <Text variant="eyebrow" onPaper>Консультація</Text>
        <Text variant="heading" as="h2" onPaper id="process-title" className="mt-3">Як проходить консультація</Text>
        <ol className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((s) => (
            <li key={s.n} className="border-t border-line/60 pt-5">
              <span className="block font-display text-heading-sm italic text-accent-deep text-etched">{s.n}</span>
              <h3 className="mt-2 font-display text-title font-medium italic heading-letterpress">{s.title}</h3>
              <p className="mt-3 text-body-sm text-ink-on-paper-soft text-etched">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <SectionEdge to="canvas" />
    </section>
  );
}
