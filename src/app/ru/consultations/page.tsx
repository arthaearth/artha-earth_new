import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ConsultationsPage } from "@/components/pages/pages";

export const metadata: Metadata = pageMetadata({ lang: "ru", path: "/consultations", title: "Консультации — Artha & Earth", description: "Консультации по Джйотиш, нумерологии, Васту, Аюрведе и Прашна: направления, формат и стоимость от 25 €." });

export default function Page() {
  return <ConsultationsPage lang="ru" />;
}
