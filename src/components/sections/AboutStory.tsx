import { Divider } from "../ui/Divider";
import { Spiral } from "../decor/Spiral";
import { BLOCKS } from "./aboutText";

/** Ширина колонок у 12-колонковій сітці від lg: три рівні. */
const SPANS = ["lg:col-span-4", "lg:col-span-4", "lg:col-span-4"];

/** Виділяє фрагменти між ** жирним: «**Artha** — …». */
function withEmphasis(text: string) {
  return text.split(/\*\*(.+?)\*\*/).map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold text-ink-on-paper">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

/** У заголовку «Artha & Earth» «&» замінює спіраль з логотипа. */
function withLogoSpiral(title: string) {
  const [before, after] = title.split(" & ");
  if (after === undefined) return title;
  return (
    <>
      {before}
      <Spiral strokeWidth={1.5} className="mx-2 inline-block size-8 align-middle text-accent-deep" />
      {after}
    </>
  );
}

/** Історія з плану: за замовчуванням згорнута, відкривається кнопкою «Читати далі». Лежить усередині першого екрану. */
export function AboutStory({ open }: { open: boolean }) {
  return (
    <div id="story-content" hidden={!open} className="pb-8 lg:pb-0">
      <Divider className="mt-8 lg:mt-6" />
      <h2 className="sr-only">Мій шлях</h2>
      <div className="mt-8 grid gap-8 lg:mt-6 lg:grid-cols-12 lg:gap-10 xl:gap-12">
        {BLOCKS.map((b, i) => (
          <div key={b.title} className={SPANS[i]}>
            <h3 className="font-display text-title font-medium italic text-ink-on-paper">{withLogoSpiral(b.title)}</h3>
            <div className="mt-3 grid gap-3">
              {b.paragraphs.map((p) => (
                <p key={p} className="text-body-sm text-ink-on-paper-soft">
                  {withEmphasis(p)}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
