import { HomePage } from "@/components/pages/pages";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  lang: "uk",
  path: "/",
  absoluteTitle: true,
  title: "Консультації з Джйотіш, нумерології, Васту та Аюрведи онлайн | Artha & Earth",
  description: "Індивідуальні онлайн-консультації Ольги Лазовської: ведична астрологія (Джйотіш), нумерологія, Васту, Аюрведа. Від 25 €. Запис за 2 хвилини.",
});

export default function Home() {
  return <HomePage lang="uk" />;
}
