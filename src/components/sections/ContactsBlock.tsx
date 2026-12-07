import Image from "next/image";
import { ContactLink } from "../ui/ContactLink";
import { Logo } from "../ui/Logo";
import { Text } from "../ui/Text";
import { localePath, type Lang } from "@/i18n";
import { CONTACTS } from "@/lib/contacts";

const TEXT = {
  uk: { eyebrow: "Контакти", title: "Зручніше написати особисто?", mail: "Пошта", all: "Усі способи зв’язку" },
  ru: { eyebrow: "Контакты", title: "Удобнее написать лично?", mail: "Почта", all: "Все способы связи" },
};

/** Контакти: невеликий темний блок наприкінці головної. Зручніше написати особисто, ніж заповнювати форму. */
export function ContactsBlock({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  return (
    <section
      id="contacts"
      aria-labelledby="contacts-title"
      className="relative isolate scroll-mt-header-compact overflow-hidden bg-canvas px-gutter-sm py-12 text-center md:px-gutter-md md:py-section-sm lg:py-section-sm xl:px-gutter"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className="object-cover opacity-60" />
        <div className="absolute inset-0 bg-linear-to-b from-canvas via-canvas/60 to-canvas/90" />
        <div className="absolute inset-0 bg-linear-to-r from-canvas/70 via-transparent to-canvas/70" />
      </div>
      <Text variant="eyebrow">{t.eyebrow}</Text>
      <h2 id="contacts-title" className="mt-3 font-display text-heading-sm font-normal italic tracking-display heading-emboss">
        {t.title}
      </h2>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 md:flex-row md:gap-4">
        <ContactLink primary label="Telegram" href={CONTACTS.telegram} target="_blank" rel="noopener noreferrer" />
        <ContactLink primary label={t.mail} href={`mailto:${CONTACTS.email}`} />
        <ContactLink primary label="WhatsApp" href={CONTACTS.whatsapp} target="_blank" rel="noopener noreferrer" />
      </div>
      <a
        href={localePath(lang, "/contact")}
        className="mt-8 inline-flex min-h-touch items-center gap-2 text-body-sm font-semibold text-accent-soft hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft"
      >
        <span className="underline underline-offset-4">{t.all}</span>
        <span aria-hidden="true">→</span>
      </a>
      <Logo href="#top" className="mx-auto mt-12" />
    </section>
  );
}
