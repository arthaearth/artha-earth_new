/** Мови сайту. Українська без префікса в адресі (/), російська під /ru. */
export const LANG_CODES = ["uk", "ru"] as const;
export type Lang = (typeof LANG_CODES)[number];
export const DEFAULT_LANG: Lang = "uk";

/** Підписи в перемикачі мов у шапці. */
export const LANG_LABEL: Record<Lang, string> = { uk: "UA", ru: "RU" };

export const isLang = (v: string): v is Lang => (LANG_CODES as readonly string[]).includes(v);

/** Адреса сторінки для мови: `localePath("ru", "/about")` → `/ru/about`, `localePath("uk", "/")` → `/`. Якір додається після шляху. */
export function localePath(lang: Lang, path = "/", hash = ""): string {
  const base = path === "/" ? "" : path;
  const prefix = lang === DEFAULT_LANG ? "" : `/${lang}`;
  return `${prefix}${base}` === "" ? `/${hash}` : `${prefix}${base}${hash}`;
}

/** Забирає мовний префікс з адреси: `/ru/about` → `/about`. */
export function stripLang(pathname: string): string {
  const m = /^\/(uk|ru)(\/.*)?$/.exec(pathname);
  return m ? (m[2] ?? "/") : pathname;
}
