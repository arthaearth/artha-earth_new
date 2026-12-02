import { Section, type SectionTone } from "./Section";
import { Text } from "../ui/Text";

/** Блок 3 головної: «Про мене» коротко. Фото додамо пізніше, поки місце під нього. */
export function AboutShort({ tone = "plain", pines }: { tone?: SectionTone; pines?: "canvas" | "paper" | false }) {
  const calm = tone === "forest";
  const paper = tone === "paper";
  return (
    <Section tone={tone} pines={pines} id="about" eyebrow="Про мене" title="Шлях у ведичних науках">
      <div className="grid items-start gap-10 lg:grid-cols-about lg:gap-16">
        <div className="flex flex-col gap-5">
          <Text calm={calm} onPaper={paper} variant="lead" className="max-w-lead">
            З 2007 року я вивчаю ведичні науки, а з 2018 року навчаюся під керівництвом мого Вчителя Шиви Ваккья Сіддха Баби:
            Джйотіш (ведичну астрологію), Санкхья Шастру (ведичну нумерологію), Аюрведу, Хатха-йогу,
            Васту Шастру та інші напрями традиції.
          </Text>
          <Text calm={calm} onPaper={paper} variant="body" className="max-w-sub text-ink-soft">
            Понад 15 років я працювала на керівній посаді у великій корпорації й будувала кар&rsquo;єру. Із
            часом зрозуміла: матеріальний успіх не завжди означає внутрішню гармонію. Ведичні науки
            стали для мене шляхом самопізнання, а сьогодні я допомагаю іншим краще зрозуміти себе,
            розкрити потенціал і знайти свій шлях.
          </Text>
        </div>
        <div
          role="img"
          aria-label="Тут буде фото"
          className="flex aspect-portrait w-full max-w-sm items-center justify-center rounded-photo border border-line/40 bg-canvas-deep/50 text-caption font-medium uppercase text-ink-muted"
        >
          Фото
        </div>
      </div>
    </Section>
  );
}
