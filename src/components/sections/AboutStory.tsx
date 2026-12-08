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

/** Історія: віхи, ключова цитата і три блоки з коротким описом і повним текстом. Лежить усередині першого екрану. */
export function AboutStory({ lang, open, onClose }: { lang: Lang; open: boolean; onClose?: () => void }) {
  const { BLOCKS, MILESTONES, QUOTE, SUMMARIES, UI } = ABOUT_BY_LANG[lang];
  return (
    <div id="story-content" hidden={!open} className="pb-8 lg:pb-0">
      <Divider className="mt-8 lg:mt-6" />
      <h2 id="story-path" className="mt-8 scroll-mt-header font-display text-title font-medium italic heading-letterpress">{UI.path}</h2>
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
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-x-16 xl:gap-x-24">
        {/* дві колонки: «Знання» й «Два виміри» одне під одним, довгий «Artha & Earth» справа — висоти колонок майже збігаються */}
        {[BLOCKS.slice(0, 2), BLOCKS.slice(2)].map((col, ci) => (
          <div key={ci} className="grid content-start gap-8 lg:gap-10">
            {col.map((b) => (
              <div key={b.title}>
                <h3 className="font-display text-title font-medium italic text-accent-deep text-etched">{b.title}</h3>
                <p className="mt-4 text-body-sm font-medium underline decoration-accent-deep/35 decoration-1 underline-offset-4 text-ink-on-paper text-etched md:text-body">{SUMMARIES[BLOCKS.indexOf(b)]}</p>
                <div className="mt-5 grid gap-3">
                  {b.paragraphs
                    .filter((p) => p !== QUOTE)
                    .map((p) => (
                      <p key={p} className="text-body-sm font-medium text-ink-on-paper text-etched md:text-body">
                        {withEmphasis(p)}
                      </p>
                    ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-controls="story-content"
          aria-expanded={open}
          className="mt-8 inline-flex min-h-touch items-center gap-2 text-body font-semibold text-accent-deep transition hover:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-deep"
        >
          <span className="underline underline-offset-8">{UI.less}</span>
          <svg aria-hidden="true" viewBox="0 0 12 8" className="w-3 rotate-180" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M1 1.5 6 6.5l5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
    </div>
  );
}
