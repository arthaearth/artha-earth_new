import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AboutPage } from "@/components/pages/pages";

export const metadata: Metadata = pageMetadata({ lang: "uk", path: "/about", title: "Про мене — Artha & Earth", description: "Понад п’ятнадцять років вивчення ведичних наук: Джйотіш, нумерологія, Васту, Аюрведа та філософія йоги." });

export default function About() {
  return <AboutPage lang="uk" />;
}
