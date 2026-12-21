import Image from "next/image";
import { localePath, type Lang } from "@/i18n";
import { CATEGORY_LABEL, type WorkItem } from "@/lib/work";
import { Divider } from "../ui/Divider";
import { Text } from "../ui/Text";
import { IntroSequence } from "../motion/IntroSequence";

const TEXT = {
  uk: { eyebrow: "Роботи", title: "Кейси", lead: "Історії консультацій: з чим приходили, що досліджували й що змінилося.", empty: "Кейси скоро зʼявляться.", open: "Читати кейс" },
  ru: { eyebrow: "Работы", title: "Кейсы", lead: "Истории консультаций: с чем приходили, что исследовали и что изменилось.", empty: "Кейсы скоро появятся.", open: "Читать кейс" },
};

/** Сторінка «Роботи» (/work): шапка й сітка карток кейсів. Кейси беремо з Keystatic, у списку лише опубліковані. */
export function WorkList({ lang, items }: { lang: Lang; items: WorkItem[] }) {
  const t = TEXT[lang];
  return (
    <section id="work" aria-labelledby="work-title" className="relative isolate min-h-view overflow-hidden bg-canvas px-gutter-sm pb-18 pt-header-compact md:px-gutter-md md:pb-26 xl:px-gutter">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className="object-cover opacity-60" />
        <div className="absolute inset-0 bg-linear-to-b from-canvas via-canvas/60 to-canvas/90" />
        <div className="absolute inset-0 bg-linear-to-r from-canvas/70 via-transparent to-canvas/70" />
      </div>
      <IntroSequence>
        <div className="pt-8 md:pt-12">
          <Text variant="eyebrow" data-intro="label">{t.eyebrow}</Text>
          <Text variant="heading" as="h1" id="work-title" className="mt-3" data-intro="title">{t.title}</Text>
          <Divider className="mt-6 max-w-56" data-intro="divider" />
          <Text variant="body" className="mt-6 max-w-sub" data-intro="text">{t.lead}</Text>
        </div>
      </IntroSequence>
      {items.length === 0 ? (
        <p className="mt-10 text-body text-ink-soft">{t.empty}</p>
      ) : (
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {items.map((w, i) => (
            <li key={w.slug} className="flex" data-reveal="slide" data-reveal-order={i % 4}>
              <a
                href={localePath(lang, `/work/${w.slug}`)}
                className="card-glass card-shimmer group/card flex w-full flex-col overflow-hidden rounded-card shadow-card-emboss transition duration-300 ease-out motion-reduce:transition-none motion-safe:hover:-translate-y-1 motion-safe:active:translate-y-0 motion-safe:active:scale-99 outline-2 outline-offset-4 outline-transparent focus-visible:outline-accent-soft"
              >
                {w.cover && (
                  <span className="relative block aspect-cover w-full overflow-hidden">
                    <Image src={w.cover} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw" className="object-cover transition duration-300 ease-out motion-reduce:transition-none motion-safe:group-hover/card:scale-105 motion-safe:group-focus-visible/card:scale-105" />
                  </span>
                )}
                <span className="flex flex-1 flex-col p-6 md:p-8">
                  <Text variant="caption" as="span" className="text-accent-bright">
                    {CATEGORY_LABEL[lang][w.category] ?? w.category}
                    {w.year ? ` · ${w.year}` : ""}
                  </Text>
                  <Text variant="title" as="h2" className="mt-3">{w.title}</Text>
                  <Divider className="mt-4 max-w-20" />
                  <span className="mt-5 text-body-sm text-ink-soft text-lift">{w.summary}</span>
                  <span className="mt-6 text-nav font-medium uppercase text-accent-soft">
                    {t.open}{" "}
                    <span aria-hidden="true" className="inline-block transition-transform duration-200 ease-out motion-reduce:transition-none motion-safe:group-hover/card:translate-x-1 motion-safe:group-focus-visible/card:translate-x-1">→</span>
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
