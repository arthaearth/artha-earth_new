import { submitBooking } from "@/app/actions/booking";
import { AboutContent } from "@/components/sections/AboutContent";
import { BookingBlock } from "@/components/sections/BookingBlock";
import { ContactsBlock } from "@/components/sections/ContactsBlock";
import { ConsultationsGrid } from "@/components/sections/ConsultationsGrid";
import { Hero } from "@/components/sections/Hero";
import { SiteHeader } from "@/components/sections/SiteHeader";

/** Головна гортається вниз по порядку: перший екран, «Про мене», «Консультації», форма заявки, контакти. «Мій підхід» ще не готовий. */
export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <AboutContent embedded />
        <ConsultationsGrid embedded />
        <BookingBlock action={submitBooking} />
        <ContactsBlock />
      </main>
    </>
  );
}
