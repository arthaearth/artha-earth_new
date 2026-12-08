import type { BookingAction } from "@/lib/booking";
import type { Lang } from "@/i18n";
import { BookingForm } from "../forms/BookingForm";
import { Section } from "./Section";

const TEXT = {
  uk: { eyebrow: "Заявка", title: "Залишити заявку" },
  ru: { eyebrow: "Заявка", title: "Оставить заявку" },
};

/** Друга секція сторінки «Контакти»: та сама форма заявки, що й на головній (BookingForm), на простому бежевому фоні, без зображень. */
export function ContactForm({ lang, action }: { lang: Lang; action: BookingAction }) {
  const t = TEXT[lang];
  return (
    <Section id="contact-form" tone="paper" eyebrow={t.eyebrow} title={t.title} className="pb-18 pt-8 md:pb-26 md:pt-10 lg:pb-26 lg:pt-10">
      <div className="max-w-3xl">
        <BookingForm action={action} />
      </div>
    </Section>
  );
}
