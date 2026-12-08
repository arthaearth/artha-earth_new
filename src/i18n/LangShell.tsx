"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { LangProvider } from "./LangContext";
import type { Lang } from "./index";

/** Мова сторінки за адресою: /ru… — російська, решта — українська. Те саме ставить у <html lang>. */
export function langFromPath(pathname: string): Lang {
  return pathname === "/ru" || pathname.startsWith("/ru/") ? "ru" : "uk";
}

export function LangShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lang = langFromPath(pathname);
  const prevPath = useRef(pathname);
  const fromHistory = useRef(false);

  // перехід на іншу сторінку (пункт меню, футер, «Усі способи зв'язку») завжди відкриває її з початку;
  // «Назад/Вперед» лишають браузеру повернути збережену прокрутку, а адреса з #якорем веде до якоря
  useEffect(() => {
    const mark = () => {
      fromHistory.current = true;
    };
    window.addEventListener("popstate", mark);
    return () => window.removeEventListener("popstate", mark);
  }, []);
  useEffect(() => {
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;
    const back = fromHistory.current;
    fromHistory.current = false;
    if (back || window.location.hash) return;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return <LangProvider lang={lang}>{children}</LangProvider>;
}
