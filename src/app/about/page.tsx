import type { Metadata } from "next";
import { AboutContent } from "@/components/sections/AboutContent";
import { SiteHeader } from "@/components/sections/SiteHeader";

export const metadata: Metadata = {
  title: "Про мене — Artha & Earth",
  description: "Понад п’ятнадцять років вивчення ведичних наук: Джйотіш, нумерологія, Васту, Аюрведа та філософія йоги.",
};

/** Сторінка «Про мене»: скелет. Шапка одразу темна, бо перший екран світлий. */
export default function About() {
  return (
    <>
      <SiteHeader solid />
      <main>
        <AboutContent />
      </main>
    </>
  );
}
