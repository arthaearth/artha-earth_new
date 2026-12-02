import type { Metadata } from "next";
import { AboutHero } from "@/components/sections/AboutHero";
import { AboutStory } from "@/components/sections/AboutStory";
import { SiteHeader } from "@/components/sections/SiteHeader";

export const metadata: Metadata = {
  title: "Про мене — Artha & Earth",
  description: "Понад десять років вивчення ведичних наук: Джйотіш, нумерологія, Васту, Аюрведа та філософія йоги.",
};

/** Сторінка «Про мене»: скелет. Шапка одразу темна, бо перший екран світлий. */
export default function About() {
  return (
    <>
      <SiteHeader solid />
      <main>
        <AboutHero />
        <AboutStory />
      </main>
    </>
  );
}
