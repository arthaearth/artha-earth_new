import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/pages";

export const metadata: Metadata = {
  title: "Про мене — Artha & Earth",
  description: "Понад п’ятнадцять років вивчення ведичних наук: Джйотіш, нумерологія, Васту, Аюрведа та філософія йоги.",
};

export default function About() {
  return <AboutPage lang="uk" />;
}
