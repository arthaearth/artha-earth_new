import type { Metadata } from "next";
import "../../fonts";
import "../globals.css";
import { LangProvider } from "@/i18n/LangContext";

export const metadata: Metadata = {
  title: "Artha & Earth — Сила в спокойствии",
  description: "Индивидуальные консультации по Джйотиш, ведической нумерологии, Васту и Аюрведе.",
};

export default function RootLayout({ children }: LayoutProps<"/ru">) {
  return (
    <html lang="ru">
      <body>
        <LangProvider lang="ru">{children}</LangProvider>
      </body>
    </html>
  );
}
