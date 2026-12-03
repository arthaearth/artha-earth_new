import { ContactLink } from "../ui/ContactLink";
import { SectionEdge } from "../decor/SectionEdge";
import { Logo } from "../ui/Logo";
import { Text } from "../ui/Text";

/** Контакти: невеликий темний блок наприкінці головної. Зручніше написати особисто, ніж заповнювати форму. */
export function ContactsBlock() {
  return (
    <section
      id="contacts"
      aria-labelledby="contacts-title"
      className="relative isolate scroll-mt-header overflow-hidden bg-canvas px-gutter-sm py-section-sm text-center md:px-gutter-md lg:py-section-sm xl:px-gutter"
    >
      <SectionEdge tone="canvas" variant="emblem" />
      <Text variant="eyebrow">Контакти</Text>
      <Text variant="heading" as="h2" id="contacts-title" className="mt-3">
        Зручніше написати особисто?
      </Text>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 md:flex-row md:gap-4">
        <ContactLink primary label="Telegram" href="https://t.me/+380504211569" target="_blank" rel="noopener noreferrer" />
        <ContactLink primary label="Пошта" href="mailto:lazovskayaolha@gmail.com" />
        <ContactLink primary label="WhatsApp" href="https://wa.me/380504211569" target="_blank" rel="noopener noreferrer" />
      </div>
      <Logo href="#top" className="mx-auto mt-12" />
    </section>
  );
}
