import type { BookingAction } from "@/lib/booking";
import type { Lang } from "@/i18n";
import { BookingForm } from "../forms/BookingForm";
import { Section } from "./Section";

const TEXT = {
  uk: { eyebrow: "Заявка", title: "Залишити заявку" },
  ru: { eyebrow: "Заявка", title: "Оставить заявку" },
};

/** Друга секція сторінки «Контакти»: та сама форма заявки, що й на головній (BookingForm), на бежевому фоні. */
export function ContactForm({ lang, action }: { lang: Lang; action: BookingAction }) {
  const t = TEXT[lang];
  return (
    <Section id="contact-form" tone="paper" eyebrow={t.eyebrow} title={t.title}>
      <div className="max-w-3xl">
        <BookingForm action={action} />
      </div>
    </Section>
  );
}
