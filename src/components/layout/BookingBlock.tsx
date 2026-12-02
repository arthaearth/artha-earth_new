import { ContactLink } from "../ui/ContactLink";
import { Section } from "../ui/Section";
import { Text } from "../ui/Text";

/** Блок 5 головної: запис. Посилання на месенджери додамо, форму заявки зробимо окремим кроком. */
export function BookingBlock() {
  return (
    <Section id="contacts" eyebrow="Запис" title="Записатися на консультацію">
      <Text variant="lead" className="max-w-3xl">
        Напишіть мені у зручний месенджер. Я особисто зв&rsquo;яжуся з вами, щоб узгодити деталі
        консультації.
      </Text>
      <div className="mt-10 flex flex-wrap gap-4">
        <ContactLink label="Telegram" primary />
        <ContactLink label="WhatsApp" primary />
        <ContactLink label="Instagram" />
        <ContactLink label="Електронна пошта" />
      </div>
    </Section>
  );
}
