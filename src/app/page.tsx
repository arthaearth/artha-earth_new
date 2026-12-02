import { submitBooking } from "@/app/actions/booking";
import { BookingBlock } from "@/components/sections/BookingBlock";
import { Hero } from "@/components/sections/Hero";
import { SiteHeader } from "@/components/sections/SiteHeader";

/**
 * Головна: шапка, перший екран і форма заявки. Блоки «Консультації», «Про мене», «Мій підхід» не підійшли:
 * їхні компоненти лежать у src/components/layout, але тут не підключені.
 */
export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <BookingBlock action={submitBooking} />
      </main>
    </>
  );
}
