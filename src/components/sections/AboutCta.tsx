import { localePath, type Lang } from "@/i18n";
import { Button } from "../ui/Button";
import { Divider } from "../ui/Divider";
import { Text } from "../ui/Text";

const TEXT = {
  uk: { title: "Готові почати?", text: "Залиште заявку або напишіть мені: разом розберемося, що вас хвилює.", cta: "Записатися на консультацію" },
  ru: { title: "Готовы начать?", text: "Оставьте заявку или напишите мне: вместе разберёмся, что вас волнует.", cta: "Записаться на консультацию" },
};

/** Заклик наприкінці «Про мене»: темний блок із кнопкою на сторінку контактів. */
export function AboutCta({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  return (
    <section id="about-cta" aria-labelledby="about-cta-title" className="relative bg-canvas px-gutter-sm py-12 text-center md:px-gutter-md md:py-section-sm xl:px-gutter">
      <Divider className="absolute inset-x-0 top-0" />
      <Text variant="heading" as="h2" id="about-cta-title">{t.title}</Text>
      <Text variant="body" className="mx-auto mt-4 max-w-sub">{t.text}</Text>
      <div className="mt-8">
        <Button href={localePath(lang, "/contact")} withArrow className="w-full md:w-auto">{t.cta}</Button>
      </div>
    </section>
  );
}
