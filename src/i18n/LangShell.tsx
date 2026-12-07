"use client";

import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { LangProvider } from "./LangContext";
import type { Lang } from "./index";

/** Мова сторінки за адресою: /ru… — російська, решта — українська. Те саме ставить у <html lang>. */
export function langFromPath(pathname: string): Lang {
  return pathname === "/ru" || pathname.startsWith("/ru/") ? "ru" : "uk";
}

export function LangShell({ children }: { children: ReactNode }) {
  const lang = langFromPath(usePathname());
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return <LangProvider lang={lang}>{children}</LangProvider>;
}
