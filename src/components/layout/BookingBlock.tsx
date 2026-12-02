import { submitBooking } from "@/app/actions/booking";
import { BookingForm } from "../forms/BookingForm";
import { ContactLink } from "../ui/ContactLink";
import { Section, type SectionTone } from "../ui/Section";
import { Text } from "../ui/Text";

/** Блок 5 головної: запис. Форма надсилає заявку на пошту, поруч месенджери (посилання додамо). */
export function BookingBlock({ tone = "plain", pines }: { tone?: SectionTone; pines?: "canvas" | "paper" | false }) {
  const calm = tone === "forest";
  return (
    <Section tone={tone} pines={pines} id="contacts" eyebrow="Запис" title="Записатися на консультацію">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <Text calm={calm} variant="lead">
            Залиште заявку, і я особисто зв&rsquo;яжуся з вами, щоб узгодити деталі консультації. Або напишіть мені
            у зручний месенджер.
          </Text>
          <div className="mt-8 flex flex-wrap gap-4">
            <ContactLink label="Telegram" primary />
            <ContactLink label="WhatsApp" primary />
            <ContactLink label="Instagram" />
            <ContactLink label="Електронна пошта" />
          </div>
        </div>
        <BookingForm action={submitBooking} />
      </div>
    </Section>
  );
}
