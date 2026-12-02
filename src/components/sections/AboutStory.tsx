import { Button } from "../ui/Button";
import { Divider } from "../ui/Divider";
import { Text } from "../ui/Text";

const BLOCKS = [
  {
    title: "Напрями традиції",
    paragraphs: [
      "За ці роки я здобула глибокі знання в різних напрямах Ведичної традиції: Джйотіш (Ведична астрологія), Санкхья Шастра (Ведична нумерологія), Аюрведа, Хатха-йога, Васту Шастра (наука про гармонію простору), Німітта Шастра (наука про знаки природи) та інших.",
    ],
  },
  {
    title: "Від кар'єри до самопізнання",
    paragraphs: [
      "Понад 15 років я обіймала керівну посаду у великій корпорації, будувала кар'єру й досягала професійних цілей. Проте з часом прийшло усвідомлення, що матеріальний успіх не завжди означає внутрішню гармонію та реалізацію свого справжнього потенціалу.",
      "Вивчення Ведичних наук стало для мене шляхом глибокого самопізнання та внутрішньої трансформації. Я відкрила для себе, що йога — це не просто фізична практика, а цілісна філософія життя, яка допомагає зрозуміти себе, причини подій і закономірності навколишнього світу.",
    ],
  },
];

/** Історія з плану сайту: два блоки й заклик записатися. Скелет: оформлення додамо наступним кроком. */
export function AboutStory() {
  return (
    <section aria-labelledby="story-title" className="relative isolate bg-paper px-gutter-sm pb-section-sm md:px-gutter-md lg:pb-section xl:px-gutter">
      <Divider />
      <Text variant="eyebrow" onPaper className="mt-section-sm lg:mt-section">
        Мій шлях
      </Text>
      <h2 id="story-title" className="sr-only">
        Мій шлях
      </h2>
      <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
        {BLOCKS.map((b) => (
          <div key={b.title}>
            <h3 className="font-display text-title font-medium italic text-ink-on-paper">{b.title}</h3>
            <div className="mt-5 grid gap-4">
              {b.paragraphs.map((p) => (
                <Text key={p} variant="body" onPaper className="text-ink-on-paper-soft">
                  {p}
                </Text>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-section-sm lg:mt-section">
        <Button href="/#contacts" withArrow onPaper className="w-full md:w-auto">
          Записатися на консультацію
        </Button>
      </div>
    </section>
  );
}
