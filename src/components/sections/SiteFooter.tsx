"use client";

import { usePathname } from "next/navigation";
import { localePath, stripLang } from "@/i18n";
import { useLang } from "@/i18n/LangContext";
import { Divider } from "../ui/Divider";
import { Logo } from "../ui/Logo";
import { NAV_ITEMS } from "./nav";

const TEXT = {
  uk: { label: "Підвал сайту", rights: "© Artha & Earth. Усі права захищено." },
  ru: { label: "Подвал сайта", rights: "© Artha & Earth. Все права защищены." },
};

/** Футер: логотип, ті самі пункти, що й у шапці, і рядок прав. Підключається лише в app/layout.tsx. */
export function SiteFooter() {
  const lang = useLang();
  const t = TEXT[lang];
  const path = stripLang(usePathname());
  return (
    <footer className="relative bg-canvas-footer px-gutter-sm pb-8 pt-10 md:px-gutter-md xl:px-gutter">
      <Divider className="absolute inset-x-0 top-0" />
      <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between" data-reveal="fade">
        <Logo href={localePath(lang)} />
        <nav aria-label={t.label} className="flex flex-col md:flex-row md:gap-6">
          {NAV_ITEMS.map((i) => (
            <a
              key={i.key}
              href={localePath(lang, i.path, i.hash)}
              aria-current={i.path !== "/" && i.path === path ? "page" : undefined}
              className="inline-flex min-h-touch items-center text-nav font-medium uppercase text-warm transition hover:brightness-125 hover:underline hover:decoration-accent hover:underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft"
            >
              {i.label[lang]}
            </a>
          ))}
        </nav>
      </div>
      <p className="mt-8 text-caption text-ink-soft" data-reveal="fade">{t.rights}</p>
    </footer>
  );
}
