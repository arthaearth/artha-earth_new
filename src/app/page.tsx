import { submitBooking } from "@/app/actions/booking";
import { AboutContent } from "@/components/sections/AboutContent";
import { ApproachBlock } from "@/components/sections/ApproachBlock";
import { ProcessBlock } from "@/components/sections/ProcessBlock";
import { BookingBlock } from "@/components/sections/BookingBlock";
import { ContactsBlock } from "@/components/sections/ContactsBlock";
import { ConsultationsGrid } from "@/components/sections/ConsultationsGrid";
import { Hero } from "@/components/sections/Hero";
import { SiteHeader } from "@/components/sections/SiteHeader";

/** Головна гортається вниз по порядку: перший екран, «Про мене», «Консультації», «Як проходить консультація», «Мій підхід», форма заявки, контакти. */
export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="*:not-first:-mt-px">
        <Hero />
        <AboutContent embedded />
        <ConsultationsGrid embedded />
        <ProcessBlock />
        <ApproachBlock />
        <BookingBlock action={submitBooking} />
        <ContactsBlock />
      </main>
    </>
  );
}
