import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/pages";

export const metadata: Metadata = {
  title: "Контакты — Artha & Earth",
  description: "Почта, Telegram и WhatsApp, а также форма заявки на консультацию.",
};

export default function Contact() {
  return <ContactPage lang="ru" />;
}
