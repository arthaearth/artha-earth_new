import { AboutShort } from "@/components/layout/AboutShort";
import { ApproachShort } from "@/components/layout/ApproachShort";
import { BookingBlock } from "@/components/layout/BookingBlock";
import { ConsultationTypes } from "@/components/layout/ConsultationTypes";
import { Hero } from "@/components/layout/Hero";
import { SiteHeader } from "@/components/layout/SiteHeader";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <ConsultationTypes />
        <AboutShort />
        <ApproachShort />
        <BookingBlock />
      </main>
    </>
  );
}
