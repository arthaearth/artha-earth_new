import type { Metadata } from "next";
import type { Lang } from "@/i18n";
import { localePath } from "@/i18n";

/** Адреса сайту. Коли зʼявиться власний домен, змінити лише тут. */
export const SITE_URL = "https://artha-earth.vercel.app";
export const SITE_NAME = "Artha & Earth";

/** Сторінки, що мають обидві мови: адреса без префікса мови. */
export const PAGES = ["/", "/about", "/consultations", "/contact", "/work"] as const;
/** Сторінка зі списку або окремий кейс (/work/slug). */
export type PagePath = (typeof PAGES)[number] | `/work/${string}`;

const LOCALE = { uk: "uk_UA", ru: "ru_RU" } as const;

/** Метадані сторінки: canonical, hreflang (UA/RU), Open Graph і Twitter. Картинку дає `opengraph-image` у корені `app`. */
export function pageMetadata({
  lang,
  path,
  title,
  description,
  absoluteTitle = false,
  image,
}: {
  lang: Lang;
  path: PagePath;
  title: string;
  description: string;
  /** true: заголовок без суфікса (головна). */
  absoluteTitle?: boolean;
  /** Своя картинка превʼю (адреса від кореня): інакше береться opengraph-image. */
  image?: string;
}): Metadata {
  const url = localePath(lang, path);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: { uk: localePath("uk", path), ru: localePath("ru", path), "x-default": localePath("uk", path) },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url,
      locale: LOCALE[lang],
      alternateLocale: LOCALE[lang === "uk" ? "ru" : "uk"],
      ...(image ? { images: [image] } : {}),
    },
    twitter: { card: "summary_large_image", title, description, ...(image ? { images: [image] } : {}) },
  };
}
