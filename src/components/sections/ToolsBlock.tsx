import { Spiral } from "../decor/Spiral";
import { Divider } from "../ui/Divider";
import { Text } from "../ui/Text";
import type { Lang } from "@/i18n";

const TEXT = {
  uk: {
    eyebrow: "Інструменти",
    title: "З чим я працюю",
    tools: [
      { name: "Джйотіш", text: "ведична астрологія" },
      { name: "Санкхья Шастра", text: "ведична нумерологія" },
      { name: "Васту Шастра", text: "знання про гармонію простору" },
      { name: "Аюрведа", text: "харчування та спосіб життя" },
      { name: "Німітта Шастра", text: "знання про знаки" },
    ],
  },
  ru: {
    eyebrow: "Инструменты",
    title: "С чем я работаю",
    tools: [
      { name: "Джйотиш", text: "ведическая астрология" },
      { name: "Санкхья Шастра", text: "ведическая нумерология" },
      { name: "Васту Шастра", text: "знание о гармонии пространства" },
      { name: "Аюрведа", text: "питание и образ жизни" },
      { name: "Нимитта Шастра", text: "знание о знаках" },
    ],
  },
};

/** Блок «Інструменти» на сторінці «Про мене»: заголовок і п'ять напрямів ведичної традиції, з якими працює провідниця. */
export function ToolsBlock({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  return (
    <section id="tools" aria-labelledby="tools-title" className="relative isolate scroll-mt-header-compact bg-canvas px-gutter-sm py-section-sm md:px-gutter-md xl:px-gutter lg:py-section">
      <Divider className="absolute inset-x-0 top-0" />
      <Text variant="eyebrow" data-reveal="slide">{t.eyebrow}</Text>
      <Text variant="heading" as="h2" id="tools-title" className="mt-3" data-reveal="title">{t.title}</Text>
      <Divider className="mt-6 max-w-56" data-reveal="draw" />
      <ul className="mt-8 grid gap-6 md:mt-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {t.tools.map((tool) => (
          <li key={tool.name} className="flex" data-reveal="slide">
            <div className="card-glass card-shimmer flex w-full items-start gap-4 rounded-card p-6 shadow-card-emboss">
              <Spiral className="mt-1 size-5 shrink-0 text-line/60" strokeWidth={2} />
              <div>
                <h3 className="heading-emboss font-display text-title font-medium italic">{tool.name}</h3>
                <p className="mt-2 text-body-sm text-ink-soft text-lift">{tool.text}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
