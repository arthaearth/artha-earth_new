import type { Metadata } from "next";
import "../fonts";
import "./globals.css";
import { LangShell } from "@/i18n/LangShell";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteHeader } from "@/components/sections/SiteHeader";

export const metadata: Metadata = {
  title: "Artha & Earth — Сила в спокої",
  description: "Індивідуальні консультації з Джйотіш, ведичної нумерології, Васту та Аюрведи.",
};

/** Єдина розкладка: шапка й футер тут і більше ніде. Мова береться з адреси (/ru…), див. LangShell. */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk">
      <body>
        <LangShell>
          <SiteHeader />
          {children}
          <SiteFooter />
        </LangShell>
      </body>
    </html>
  );
}
