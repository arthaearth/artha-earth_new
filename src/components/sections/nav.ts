import type { Lang } from "@/i18n";

/** Пункти меню для шапки й футера: сторінка (`path`) і, якщо треба, якір на ній. */
export const NAV_ITEMS: { key: string; path: string; hash: string; label: Record<Lang, string> }[] = [
  { key: "about", path: "/", hash: "#about", label: { uk: "Про мене", ru: "Обо мне" } },
  { key: "services", path: "/", hash: "#services", label: { uk: "Консультації", ru: "Консультации" } },
  { key: "approach", path: "/", hash: "#approach", label: { uk: "Мій підхід", ru: "Мой подход" } },
  { key: "contacts", path: "/", hash: "#contacts", label: { uk: "Контакти", ru: "Контакты" } },
];
