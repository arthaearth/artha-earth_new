import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ConsultationsPage } from "@/components/pages/pages";

export const metadata: Metadata = pageMetadata({ lang: "uk", path: "/consultations", title: "Консультації — Artha & Earth", description: "Консультації з Джйотіш, нумерології, Васту, Аюрведи та Прашна: напрямки, формат і вартість від 25 €." });

export default function Page() {
  return <ConsultationsPage lang="uk" />;
}
