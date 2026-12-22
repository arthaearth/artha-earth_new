"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LANG_CODES, LANG_LABEL, localePath, stripLang, type Lang } from "@/i18n";
import { useLang } from "@/i18n/LangContext";
import { NAV_ITEMS } from "./nav";
import { Burger } from "../ui/Burger";
import { Button } from "../ui/Button";
import { Divider } from "../ui/Divider";
import { LangSwitcher } from "../ui/LangSwitcher";
import { Logo } from "../ui/Logo";
import { NavLink } from "../ui/NavLink";

const TEXT: Record<Lang, { main: string; mobile: string; book: string; bookLong: string }> = {
  uk: { main: "Головне меню", mobile: "Мобільне меню", book: "Записатися", bookLong: "Записатися на консультацію" },
  ru: { main: "Главное меню", mobile: "Мобильное меню", book: "Записаться", bookLong: "Записаться на консультацію".replace("консультацію", "консультацию") },
};
export const LANGS = LANG_CODES.map((c) => LANG_LABEL[c]);

/** Верхнє меню: закріплюється й при прокручуванні отримує напівпрозорий розмитий фон. `solid` тримає фон завжди (світлі сторінки). */
export function SiteHeader() {
  const lang = useLang();
  const router = useRouter();
  const pathname = usePathname();
  const path = stripLang(pathname);
  // на головній шапка прозора над першим екраном; на інших сторінках одразу темна
  const solid = path !== "/";
  const t = TEXT[lang];
  const NAV = NAV_ITEMS.map((i) => ({ href: localePath(lang, i.path, i.hash), label: i.label[lang], current: i.path !== "/" && i.path === path }));
  const home = localePath(lang);
  const booking = localePath(lang, "/", "#booking");
  const switchLang = (label: string) => {
    const next = LANG_CODES.find((c) => LANG_LABEL[c] === label);
    if (!next || next === lang) return;
    router.push(localePath(next, stripLang(pathname), window.location.hash));
  };
  const [scrolledState, setScrolled] = useState(false);
  // на світлих сторінках шапка одразу темна, інакше світлий текст зливається з фоном
  const scrolled = solid || scrolledState;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // меню закривається по Esc і на широкому екрані; фон не прокручується, поки меню відкрите
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);
  const bg = open
    ? "bg-canvas-deep/95 backdrop-blur-sm"
    : scrolled
      ? "bg-canvas-deep/80 backdrop-blur-sm"
      : "";

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={[
        "fixed inset-x-0 top-0 z-50 grid items-center px-gutter-sm transition-all duration-300 motion-reduce:transition-colors",
        "grid-cols-bar-sm md:px-gutter-md lg:grid-cols-bar xl:px-gutter",
        scrolled ? "h-header-compact" : "h-header",
        bg,
      ].join(" ")}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -bottom-2 -z-10 bg-linear-to-b from-canvas-deep/60 via-canvas-deep/40 via-70% to-transparent" />
      <Logo href={home} />
      <nav aria-label={t.main} className="hidden gap-4 lg:flex xl:gap-6">
        {NAV.map((i) => (
          <NavLink key={i.href} href={i.href} current={i.current}>
            {i.label}
          </NavLink>
        ))}
      </nav>
      <div className="flex items-center justify-end gap-1 md:gap-5.5">
        <LangSwitcher languages={LANGS} value={LANG_LABEL[lang]} onChange={switchLang} className="max-xs:hidden" />
        <Button href={booking} variant="outline" size="sm" className="max-md:hidden">
          {t.book}
        </Button>
        <Burger open={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)} className="lg:hidden" />
      </div>

      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={[
          "absolute left-0 right-0 top-full flex flex-col border-b border-line/35 bg-canvas-deep px-gutter-sm pb-6 pt-1 shadow-menu transition-all duration-300 md:px-gutter-md lg:hidden",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0 motion-reduce:translate-y-0",
        ].join(" ")}
      >
        <nav aria-label={t.mobile} className="flex flex-col">
          {NAV.map((i) => (
            <NavLink key={i.href} href={i.href} current={i.current} block onClick={close} tabIndex={open ? 0 : -1}>
              {i.label}
            </NavLink>
          ))}
        </nav>
        <LangSwitcher languages={LANGS} value={LANG_LABEL[lang]} onChange={switchLang} className="mt-4 xs:hidden" />
        <Button href={booking} withArrow onClick={close} tabIndex={open ? 0 : -1} className="mt-6">
          {t.bookLong}
        </Button>
      </div>
      <Divider className="absolute inset-x-0 bottom-0" />
    </header>
  );
}
