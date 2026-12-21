"use client";

import Image from "next/image";
import { localePath } from "@/i18n";
import { useLang } from "@/i18n/LangContext";
import { IntroSequence } from "@/components/motion/IntroSequence";
import { Button } from "@/components/ui/Button";
import { Divider } from "@/components/ui/Divider";
import { Text } from "@/components/ui/Text";

const TEXT = {
  uk: { eyebrow: "Помилка 404", title: "Сторінку не знайдено", lead: "Можливо, адреса змінилася або сторінки більше немає. Поверніться на головну: там усе, що потрібно.", home: "На головну" },
  ru: { eyebrow: "Ошибка 404", title: "Страница не найдена", lead: "Возможно, адрес изменился или страницы больше нет. Вернитесь на главную: там всё, что нужно.", home: "На главную" },
};

/** Сторінка «не знайдено» (404): у стилі сайту, мова за адресою. Шапка й футер підключає layout. */
export default function NotFound() {
  const lang = useLang();
  const t = TEXT[lang];
  return (
    <main>
      <section aria-labelledby="not-found-title" className="relative isolate flex min-h-view flex-col justify-center overflow-hidden bg-canvas px-gutter-sm pb-18 pt-header md:px-gutter-md md:pb-26 xl:px-gutter">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className="object-cover opacity-60" />
          <div className="absolute inset-0 bg-linear-to-b from-canvas via-canvas/60 to-canvas/90" />
          <div className="absolute inset-0 bg-linear-to-r from-canvas/70 via-transparent to-canvas/70" />
        </div>
        <IntroSequence>
          <div className="max-w-hero">
            <Text variant="eyebrow" data-intro="label">{t.eyebrow}</Text>
            <Text variant="display" as="h1" id="not-found-title" className="mt-3" data-intro="title">{t.title}</Text>
            <Divider className="mt-6 max-w-56" data-intro="divider" />
            <Text variant="lead" className="mt-6 max-w-lead" data-intro="text">{t.lead}</Text>
            <div className="mt-10 flex" data-intro="actions">
              <Button href={localePath(lang)} withArrow className="w-full md:w-auto">{t.home}</Button>
            </div>
          </div>
        </IntroSequence>
      </section>
    </main>
  );
}
