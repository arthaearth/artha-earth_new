import { submitBooking } from "@/app/actions/booking";
import { BookingForm } from "../forms/BookingForm";
import { ContactLink } from "../ui/ContactLink";
import { Section } from "../ui/Section";
import { Text } from "../ui/Text";

/** Блок 5 головної: «Записатися на консультацію». Бежевий фон, зліва заголовок і контакти, справа форма. */
export function BookingBlock() {
  return (
    <Section
      id="contacts"
      tone="paper"
      fog
      split
      eyebrow="Записатися на консультацію"
      title="Почнімо з вашого запиту."
      intro={
        <>
          <Text variant="lead" onPaper>
            Розкажіть коротко, що зараз потребує ясності. Я відповім із наступними кроками та доступним часом.
          </Text>
          <div className="mt-8 flex flex-wrap gap-4">
            <ContactLink label="Telegram" primary onPaper />
            <ContactLink label="WhatsApp" primary onPaper />
            <ContactLink label="Instagram" onPaper />
            <ContactLink label="Електронна пошта" onPaper />
          </div>
        </>
      }
    >
      <BookingForm action={submitBooking} />
    </Section>
  );
}
