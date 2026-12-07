import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/pages";

export const metadata: Metadata = {
  title: "Обо мне — Artha & Earth",
  description: "Более пятнадцати лет изучения ведических наук: Джйотиш, нумерология, Васту, Аюрведа и философия йоги.",
};

export default function About() {
  return <AboutPage lang="ru" />;
}
