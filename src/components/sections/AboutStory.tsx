import { Divider } from "../ui/Divider";

/** Ширина колонок у 12-колонковій сітці від lg: дві рівні. */
const SPANS = ["lg:col-span-6", "lg:col-span-6"];

const BLOCKS = [
  {
    title: "Початок шляху",
    paragraphs: [
      "За ці роки я здобула глибокі знання в різних напрямах Ведичної традиції: Джйотіш (Ведична астрологія), Санкхья Шастра (Ведична нумерологія), Аюрведа, Хатха-йога, Васту Шастра (наука про гармонію простору), Німітта Шастра (наука про знаки природи) та інших.",
    ],
  },
  {
    title: "Сьогодні",
    paragraphs: [
      "Сьогодні я застосовую ці знання не лише у власному житті, а й допомагаю іншим людям краще зрозуміти себе, розкрити свій потенціал і знайти свій шлях.",
      "Так народився простір Artha & Earth — гармонія внутрішнього та зовнішнього світу.",
      "Artha (अर्थ) — одна з чотирьох Пурушартх, цілей людського життя: не лише матеріальний добробут, а й ресурси, сенс, реалізація, здатність створювати стійку основу для життя. Earth — Земля, втілення, природа, тіло, дім, простір, вкоріненість. Разом — гармонійне поєднання внутрішньої природи людини з її проявом у матеріальному світі.",
    ],
  },
];

/** Історія з плану: за замовчуванням згорнута, відкривається кнопкою «Читати далі». Лежить усередині першого екрану. */
export function AboutStory({ open }: { open: boolean }) {
  return (
    <div id="story-content" hidden={!open} className="pb-8 lg:pb-0">
      <Divider className="mt-8 lg:mt-6" />
      <h2 className="sr-only">Мій шлях</h2>
      <div className="mt-8 grid gap-8 lg:mt-6 lg:grid-cols-12 lg:gap-10 xl:gap-12">
        {BLOCKS.map((b, i) => (
          <div key={b.title} className={SPANS[i]}>
            <h3 className="font-display text-title font-medium italic text-ink-on-paper">{b.title}</h3>
            <div className="mt-3 grid gap-3">
              {b.paragraphs.map((p) => (
                <p key={p} className="text-body-sm text-ink-on-paper-soft">
                  {p}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
