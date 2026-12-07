"use client";

import type { ReactNode } from "react";
import { UI } from "@/i18n/ui";
import { useLang } from "@/i18n/LangContext";

/**
 * Текст помилки під полем. Перед текстом візуально прихований префікс «Помилка:»,
 * щоб екранний читач розумів, що це помилка. Поле підключає його через aria-describedby.
 */
export function FieldError({ id, children, onPaper }: { id?: string; children: ReactNode; onPaper?: boolean }) {
  const t = UI[useLang()];
  return (
    <p id={id} className={["text-caption font-medium", onPaper ? "text-danger-on-paper" : "text-danger"].join(" ")}>
      <span className="sr-only">{t.errorPrefix}: </span>
      {children}
    </p>
  );
}
