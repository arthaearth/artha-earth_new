import { Divider } from "../ui/Divider";
import { Text } from "../ui/Text";
import type { Lang } from "@/i18n";
import { ABOUT_BY_LANG } from "./aboutText";

/** Виділяє фрагменти між ** жирним: «**Artha** — …». */
function withEmphasis(text: string) {
  return text.split(/\*\*(.+?)\*\*/).map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold text-ink-on-paper text-etched">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

/** Історія: віхи, ключова цитата і три блоки з коротким описом; повний текст розкривається в кожному. Лежить усередині першого екрану. */
export function AboutStory({ lang, open, detailsOpen = false }: { lang: Lang; open: boolean; detailsOpen?: boolean }) {
  const { BLOCKS, MILESTONES, QUOTE, SUMMARIES, UI } = ABOUT_BY_LANG[lang];
  return (
    <div id="story-content" hidden={!open} className="pb-8 lg:pb-0">
      <Divider className="mt-8 lg:mt-6" />
      <h2 className="mt-8 font-display text-title font-medium italic heading-letterpress">{UI.path}</h2>
      <dl className="mt-5 grid grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-4">
        {MILESTONES.map((m) => (
          <div key={m.year}>
            <dt className="font-display text-heading-sm text-accent-deep text-etched">{m.year}</dt>
            <dd className="mt-1 text-body-sm font-medium text-ink-on-paper text-etched md:text-body">{m.text}</dd>
          </div>
        ))}
      </dl>
      <Divider className="my-8" />
      <Text variant="quote" onPaper className="mx-auto max-w-lead text-balance text-center font-semibold">
        {QUOTE}
      </Text>
      <Divider className="my-8" />
      <div className="grid gap-8 lg:grid-cols-3 lg:gap-10 xl:gap-12">
        {BLOCKS.map((b, bi) => (
          <div key={b.title}>
            <h3 className="font-display text-title font-medium italic heading-letterpress">{b.title}</h3>
            <p className="mt-2 text-body-sm font-medium text-ink-on-paper text-etched md:text-body">{SUMMARIES[bi]}</p>
            <details className="group mt-3" open={detailsOpen || undefined}>
              <summary className="inline-flex min-h-touch cursor-pointer list-none items-center gap-2 text-body-sm font-medium text-accent-deep underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-deep">
                {UI.readFull}
                <span aria-hidden="true" className="transition-transform group-open:rotate-180">⌄</span>
              </summary>
              <div className="mt-2 grid gap-3">
                {b.paragraphs
                  .filter((p) => p !== QUOTE)
                  .map((p) => (
                    <p key={p} className="text-body-sm font-medium text-ink-on-paper text-etched md:text-body">
                      {withEmphasis(p)}
                    </p>
                  ))}
              </div>
            </details>
          </div>
        ))}
      </div>
    </div>
  );
}
