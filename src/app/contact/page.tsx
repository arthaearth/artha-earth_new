import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContactPage } from "@/components/pages/pages";

export const metadata: Metadata = pageMetadata({ lang: "uk", path: "/contact", title: "Контакти — Artha & Earth", description: "Пошта, Telegram і WhatsApp, а також форма заявки на консультацію." });

export default function Contact() {
  return <ContactPage lang="uk" />;
}
