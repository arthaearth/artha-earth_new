import Image from "next/image";
import { CONTACTS } from "@/lib/contacts";
import type { Lang } from "@/i18n";
import { ContactLink } from "../ui/ContactLink";
import { CopyButton } from "../ui/CopyButton";
import { Divider } from "../ui/Divider";
import { Text } from "../ui/Text";

const TEXT = {
  uk: {
    eyebrow: "Контакти",
    title: "Напишіть мені",
    lead: "Оберіть зручний спосіб: пошта, Telegram або WhatsApp. Або залиште заявку у формі нижче.",
    mail: "Пошта",
    copy: "Скопіювати пошту",
    copied: "Скопійовано",
    reply: "Відповідаю на листи й заявки протягом 24 годин.",
  },
  ru: {
    eyebrow: "Контакты",
    title: "Напишите мне",
    lead: "Выберите удобный способ: почта, Telegram или WhatsApp. Или оставьте заявку в форме ниже.",
    mail: "Почта",
    copy: "Скопировать почту",
    copied: "Скопировано",
    reply: "Отвечаю на письма и заявки в течение 24 часов.",
  },
};

/** Перший блок сторінки «Контакти»: пошта текстом (відкриває поштову програму), копіювання, месенджери, час відповіді. */
export function ContactChannels({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  return (
    <section
      id="contact-channels"
      aria-labelledby="contact-channels-title"
      className="relative isolate overflow-hidden bg-canvas px-gutter-sm pb-8 pt-header-compact md:px-gutter-md md:pb-12 xl:px-gutter"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className="object-cover opacity-60" />
        <div className="absolute inset-0 bg-linear-to-b from-canvas via-canvas/60 to-canvas/90" />
        <div className="absolute inset-0 bg-linear-to-r from-canvas/70 via-transparent to-canvas/70" />
      </div>
      <div className="grid pt-8 md:pt-12 lg:grid-cols-2 lg:items-stretch lg:gap-x-16 xl:gap-x-24">
        <div>
          <Text variant="eyebrow">{t.eyebrow}</Text>
          <Text variant="heading" as="h1" id="contact-channels-title" className="mt-3">{t.title}</Text>
          <Divider className="mt-6 max-w-56 lg:mt-7" />
          <Text variant="body" className="mt-6 max-w-sub lg:mt-8">{t.lead}</Text>
        </div>

        <div className="mt-8 lg:mt-0 lg:flex lg:flex-col lg:pt-10">
          <div className="flex flex-col items-start gap-x-6 gap-y-1 md:flex-row md:flex-wrap md:items-baseline">
            <a
              href={`mailto:${CONTACTS.email}`}
              className="inline-flex min-h-touch items-center font-display text-title italic text-accent-soft transition hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft"
            >
              {CONTACTS.email}
            </a>
            <CopyButton text={CONTACTS.email} label={t.copy} copiedLabel={t.copied} />
          </div>

          <div className="mt-6 flex flex-col items-start gap-3 md:flex-row md:gap-4 lg:mt-5">
            <ContactLink primary label="Telegram" href={CONTACTS.telegram} target="_blank" rel="noopener noreferrer" />
            <ContactLink primary label="WhatsApp" href={CONTACTS.whatsapp} target="_blank" rel="noopener noreferrer" />
          </div>
          <p className="mt-8 text-body-sm font-medium text-ink-soft lg:mt-auto lg:pt-4">{t.reply}</p>
        </div>
      </div>
    </section>
  );
}
