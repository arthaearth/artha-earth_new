import type { Metadata } from "next";
import "../fonts";
import "./globals.css";
import { LangShell } from "@/i18n/LangShell";
import { RevealOnScroll } from "@/components/sections/RevealOnScroll";
import { SiteChrome } from "@/components/sections/SiteChrome";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { siteJsonLd } from "@/lib/jsonld";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Artha & Earth — Сила в спокої",
  description: "Індивідуальні консультації з Джйотіш, ведичної нумерології, Васту та Аюрведи.",
};

/** Єдина розкладка: шапка й футер тут і більше ніде. Мова береться з адреси (/ru…), див. LangShell. */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd()).replace(/</g, "\\u003c") }} />
        <LangShell>
          <SiteChrome header={<SiteHeader />} footer={<SiteFooter />}>
            <RevealOnScroll />
            {children}
          </SiteChrome>
        </LangShell>
      </body>
    </html>
  );
}
