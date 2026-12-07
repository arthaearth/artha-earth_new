"use client";

import { createContext, useContext, type ReactNode } from "react";
import { DEFAULT_LANG, type Lang } from "./index";

const LangContext = createContext<Lang>(DEFAULT_LANG);

/** Віддає мову сторінки компонентам системи (поля, бургер, перемикач мов), яким тексти потрібні без пропа. */
export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
