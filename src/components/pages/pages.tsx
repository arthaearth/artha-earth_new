import { submitBooking } from "@/app/actions/booking";
import type { Lang } from "@/i18n";
import { AboutCta } from "@/components/sections/AboutCta";
import { AboutContent } from "@/components/sections/AboutContent";
import { ApproachBlock } from "@/components/sections/ApproachBlock";
import { BookingBlock } from "@/components/sections/BookingBlock";
import { ContactChannels } from "@/components/sections/ContactChannels";
import { ContactForm } from "@/components/sections/ContactForm";
import { ConsultationsGrid } from "@/components/sections/ConsultationsGrid";
import { ContactsBlock } from "@/components/sections/ContactsBlock";
import { Hero } from "@/components/sections/Hero";
import { ProcessBlock } from "@/components/sections/ProcessBlock";
import { ToolsBlock } from "@/components/sections/ToolsBlock";

/** Головна гортається вниз по порядку: перший екран, «Про мене», «Консультації», «Як проходить консультація», «Мій підхід», форма заявки, контакти. */
export function HomePage({ lang }: { lang: Lang }) {
  return (
    <>
      <main className="*:not-first:-mt-px">
        <Hero lang={lang} />
        <AboutContent lang={lang} embedded />
        <ConsultationsGrid lang={lang} embedded />
        <ProcessBlock lang={lang} />
        <ApproachBlock lang={lang} />
        <BookingBlock lang={lang} action={submitBooking} />
        <ContactsBlock lang={lang} />
      </main>
    </>
  );
}

/** Сторінка «Про мене». Шапка одразу темна, бо перший екран світлий. */
export function AboutPage({ lang }: { lang: Lang }) {
  return (
    <>
      <main>
        <AboutContent lang={lang} />
        <ToolsBlock lang={lang} />
        <AboutCta lang={lang} />
      </main>
    </>
  );
}

export function ConsultationsPage({ lang }: { lang: Lang }) {
  return (
    <>
      <main>
        <ConsultationsGrid lang={lang} />
      </main>
    </>
  );
}

/** Сторінка «Контакти»: канали зв’язку й та сама форма заявки, що на головній. */
export function ContactPage({ lang }: { lang: Lang }) {
  return (
    <main>
      <ContactChannels lang={lang} />
      <ContactForm lang={lang} action={submitBooking} />
    </main>
  );
}
