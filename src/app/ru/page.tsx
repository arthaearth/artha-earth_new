import { HomePage } from "@/components/pages/pages";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  lang: "ru",
  path: "/",
  absoluteTitle: true,
  title: "Консультации по Джйотиш, нумерологии, Васту и Аюрведе онлайн | Artha & Earth",
  description: "Индивидуальные онлайн-консультации Ольги Лазовской: ведическая астрология (Джйотиш), нумерология, Васту, Аюрведа. От 25 €. Запись за 2 минуты.",
});

export default function Home() {
  return <HomePage lang="ru" />;
}
