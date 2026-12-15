import type { MetadataRoute } from "next";
import { localePath } from "@/i18n";
import { PAGES, SITE_URL, type PagePath } from "@/lib/seo";
import { listWork } from "@/lib/work";

/** Усі сторінки в обох мовах (і опубліковані кейси); кожен запис повідомляє пару UA/RU для пошуку. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const url = (lang: "uk" | "ru", path: PagePath) => `${SITE_URL}${localePath(lang, path)}`;
  const work = await listWork();
  // «/work» у карті сайту лише коли є опубліковані кейси.
  const pages = work.length ? PAGES : PAGES.filter((p) => p !== "/work");
  const paths: PagePath[] = [...pages, ...work.map((w) => `/work/${w.slug}` as const)];
  return paths.flatMap((path) =>
    (["uk", "ru"] as const).map((lang) => ({
      url: url(lang, path),
      changeFrequency: path === "/" ? ("monthly" as const) : ("yearly" as const),
      priority: path === "/" ? 1 : 0.7,
      alternates: { languages: { uk: url("uk", path), ru: url("ru", path) } },
    })),
  );
}
