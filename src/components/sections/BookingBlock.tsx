import type { BookingAction } from "@/lib/booking";
import { BookingForm } from "../forms/BookingForm";
import { Section } from "./Section";
import { Text } from "../ui/Text";

/** Блок 5 головної: «Записатися на консультацію». Бежевий фон, зліва заголовок і текст, справа форма. Контакти будуть окремим блоком. */
export function BookingBlock({ action }: { action: BookingAction }) {
  return (
    <Section
      id="contacts"
      tone="paper"
      fog
      split
      eyebrow="Записатися на консультацію"
      title="Почнімо з вашого запиту."
      intro={
        <div className="relative">
          {/* локальний туман: ялина за цим текстом розчиняється в дымці */}
          <div aria-hidden="true" className="absolute -inset-x-20 -inset-y-14 -z-10 hidden bg-radial from-paper/90 via-paper/60 via-35% to-paper/0 to-70% lg:block" />
          <Text variant="lead" onPaper className="max-w-lead">
            Розкажіть коротко, що зараз потребує ясності. Я відповім із наступними кроками та доступним часом.
          </Text>
        </div>
      }
    >
      <BookingForm action={action} />
    </Section>
  );
}
