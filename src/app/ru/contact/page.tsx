import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContactPage } from "@/components/pages/pages";

export const metadata: Metadata = pageMetadata({ lang: "ru", path: "/contact", title: "Контакты — Artha & Earth", description: "Почта, Telegram и WhatsApp, а также форма заявки на консультацию." });

export default function Contact() {
  return <ContactPage lang="ru" />;
}
