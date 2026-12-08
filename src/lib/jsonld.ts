import { PRICES_UK } from "@/components/sections/BookingBlock";
import { CONTACTS } from "./contacts";
import { SITE_NAME, SITE_URL } from "./seo";

/** Структуровані дані (JSON-LD) для пошуку: послуга, власниця, Telegram і перелік консультацій із цінами. */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_NAME,
    url: SITE_URL,
    description: "Індивідуальні онлайн-консультації: ведична астрологія (Джйотіш), нумерологія, Васту, Аюрведа.",
    areaServed: "Online",
    availableLanguage: ["uk", "ru"],
    founder: { "@type": "Person", name: "Ольга Лазовська", url: `${SITE_URL}/about` },
    sameAs: [CONTACTS.telegram],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Консультації",
      itemListElement: PRICES_UK.map((p) => ({
        "@type": "Offer",
        price: p.price.replace(/[^\d]/g, ""),
        priceCurrency: "EUR",
        itemOffered: { "@type": "Service", name: p.name, description: p.note },
      })),
    },
  };
}
