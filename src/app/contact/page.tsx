import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/pages";

export const metadata: Metadata = {
  title: "Контакти — Artha & Earth",
  description: "Пошта, Telegram і WhatsApp, а також форма заявки на консультацію.",
};

export default function Contact() {
  return <ContactPage lang="uk" />;
}
