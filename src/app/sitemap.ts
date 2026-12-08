import type { MetadataRoute } from "next";
import { localePath } from "@/i18n";
import { PAGES, SITE_URL } from "@/lib/seo";

/** Усі сторінки в обох мовах; кожен запис повідомляє пару UA/RU для пошуку. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (lang: "uk" | "ru", path: (typeof PAGES)[number]) => `${SITE_URL}${localePath(lang, path)}`;
  return PAGES.flatMap((path) =>
    (["uk", "ru"] as const).map((lang) => ({
      url: url(lang, path),
      changeFrequency: path === "/" ? ("monthly" as const) : ("yearly" as const),
      priority: path === "/" ? 1 : 0.7,
      alternates: { languages: { uk: url("uk", path), ru: url("ru", path) } },
    })),
  );
}
