import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AboutPage } from "@/components/pages/pages";

export const metadata: Metadata = pageMetadata({ lang: "ru", path: "/about", title: "Обо мне — Artha & Earth", description: "Более пятнадцати лет изучения ведических наук: Джйотиш, нумерология, Васту, Аюрведа и философия йоги." });

export default function About() {
  return <AboutPage lang="ru" />;
}
