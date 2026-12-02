import { Card } from "../ui/Card";
import { Section, type SectionTone } from "../ui/Section";
import { Text } from "../ui/Text";

const TYPES = [
  { title: "Рішення", text: "Робота, зміна роботи, переїзд, вибір часу для важливих кроків, підбір персоналу для бізнесу." },
  { title: "Стосунки", text: "Партнерство, сумісність, стосунки з близькими й у роботі." },
  { title: "Дім і ритм життя", text: "Режим дня та правила харчування згідно з аюрведою й ведичною традицією." },
  { title: "Васту", text: "Онлайн-розбір дому чи квартири за планом: аналіз простору та рекомендації для його гармонізації." },
  {
    title: "Прашна",
    meta: "25 євро",
    text: "Експрес-консультація: відповідь на одне конкретне запитання «так» або «ні» електронною поштою. Дані народження не обов'язкові.",
  },
] as const;

/** Блок 2 головної: ідея «жити в йозі» та види консультацій на вибір. */
export function ConsultationTypes({ tone = "plain", pines }: { tone?: SectionTone; pines?: "canvas" | "paper" | false }) {
  const calm = tone === "forest";
  const paper = tone === "paper";
  return (
    <Section tone={tone} pines={pines} id="services" eyebrow="Консультації" title="Жити в йозі">
      <Text calm={calm} onPaper={paper} variant="lead" className="max-w-3xl">
        Для мене жити в йозі означає не просто практикувати йогу, а зробити її способом життя: бути
        усвідомленою у думках, словах і діях, зберігати внутрішню рівновагу й щодня наближатися до
        пізнання своєї істинної природи.
      </Text>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 sm:mt-14">
        {TYPES.map((t) => (
          <li key={t.title} className="flex">
            <Card calm={calm} onPaper={paper} title={t.title} meta={"meta" in t ? t.meta : undefined} className="w-full">
              {t.text}
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
