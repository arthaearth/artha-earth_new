import { Section } from "../ui/Section";
import { Text } from "../ui/Text";

const FACTS = [
  { label: "Формат", value: "онлайн" },
  { label: "Тривалість", value: "1–1,5 години" },
  { label: "Вартість", value: "100 євро" },
  { label: "Для запису потрібні", value: "дата, точний час і місце народження" },
] as const;

/** Блок 4 головної: коротко про підхід і формат консультації. */
export function ApproachShort({ tone = "plain" }: { tone?: "plain" | "forest" }) {
  const calm = tone === "forest";
  return (
    <Section tone={tone} id="approach" eyebrow="Мій підхід" title="Знання як внутрішнє світло">
      <Text calm={calm} variant="lead" className="max-w-3xl">
        Моя робота починається з людини, а не з її карти народження. Рішення варто спирати на
        розуміння й спокій, а не на страх: розуміння обставин і причин уже перший крок до
        покращення ситуації.
      </Text>
      <dl className="mt-10 grid gap-x-10 gap-y-6 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
        {FACTS.map((f) => (
          <div key={f.label} className="border-t border-line/40 pt-4">
            <dt className="text-caption font-medium uppercase text-accent">{f.label}</dt>
            <dd className="mt-2 text-body-sm text-ink sm:text-body">{f.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
