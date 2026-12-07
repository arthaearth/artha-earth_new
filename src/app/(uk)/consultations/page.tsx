import type { Metadata } from "next";
import { ConsultationsPage } from "@/components/pages/pages";

export const metadata: Metadata = { title: "Консультації — Artha & Earth" };

export default function Page() {
  return <ConsultationsPage lang="uk" />;
}
