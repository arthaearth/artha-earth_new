import { submitBooking } from "@/app/actions/booking";
import { BookingBlock } from "@/components/layout/BookingBlock";
import { Hero } from "@/components/layout/Hero";
import { SiteHeader } from "@/components/layout/SiteHeader";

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
