import { submitBooking } from "@/app/actions/booking";
import { BookingForm } from "../forms/BookingForm";
import { Section } from "../ui/Section";
import { Text } from "../ui/Text";

/** Блок 5 головної: «Записатися на консультацію». Бежевий фон, зліва заголовок і текст, справа форма. Контакти будуть окремим блоком. */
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
        <Text variant="lead" onPaper>
          Розкажіть коротко, що зараз потребує ясності. Я відповім із наступними кроками та доступним часом.
        </Text>
      }
    >
      <BookingForm action={submitBooking} />
    </Section>
  );
}
