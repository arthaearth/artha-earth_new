import Image from "next/image";
import type { BookingAction } from "@/lib/booking";
import type { Lang } from "@/i18n";
import { BookingForm } from "../forms/BookingForm";
import { Section } from "./Section";

const TEXT = {
  uk: { eyebrow: "Заявка", title: "Залишити заявку" },
  ru: { eyebrow: "Заявка", title: "Оставить заявку" },
};

/** Сосни справа: форма лежить зліва, ліс проступає в порожній частині блоку й розчиняється до форми. Фон нерухомий (передається як `backdrop`, поза блоками, що з'являються). */
const FOREST = (
  <div aria-hidden="true" className="absolute inset-0 -z-10">
    <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className="object-cover object-right-bottom opacity-15 mix-blend-multiply sepia saturate-300 brightness-150 lg:opacity-35" />
    <div className="absolute inset-0 bg-linear-to-b from-paper via-paper/80 to-paper/50 lg:bg-linear-to-r lg:from-paper lg:via-paper/85 lg:via-45% lg:to-paper/0" />
    <div className="absolute inset-0 bg-linear-to-b from-paper via-paper/60 via-15% to-paper/0 to-40%" />
  </div>
);

/** Друга секція сторінки «Контакти»: та сама форма заявки, що й на головній (BookingForm), на бежевому фоні з соснами справа. */
export function ContactForm({ lang, action }: { lang: Lang; action: BookingAction }) {
  const t = TEXT[lang];
  return (
    <Section id="contact-form" tone="paper" eyebrow={t.eyebrow} title={t.title} backdrop={FOREST} className="pb-18 pt-8 md:pb-26 md:pt-10 lg:pb-26 lg:pt-10">
      <div className="max-w-3xl">
        <BookingForm action={action} />
      </div>
    </Section>
  );
}
