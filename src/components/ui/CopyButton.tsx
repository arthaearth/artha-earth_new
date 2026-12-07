"use client";

import { useEffect, useState } from "react";
import { Button } from "./Button";

type Props = {
  /** Що копіюється в буфер. */
  text: string;
  label: string;
  /** Підпис після копіювання (на 2 секунди). */
  copiedLabel: string;
  onPaper?: boolean;
  className?: string;
};

/** Кнопка «Скопіювати»: кладе текст у буфер обміну й на мить змінює підпис. Стани як у Button; результат оголошує скрінрідер. */
export function CopyButton({ text, label, copiedLabel, onPaper, className }: Props) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // буфер недоступний (старий браузер, немає дозволу): виділяємо текст через тимчасове поле
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.className = "sr-only";
      document.body.appendChild(field);
      field.select();
      try {
        setCopied(document.execCommand("copy"));
      } finally {
        field.remove();
      }
    }
  }

  return (
    <>
      <Button type="button" variant="outline" size="sm" onPaper={onPaper} onClick={copy} className={className}>
        {copied ? copiedLabel : label}
      </Button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? copiedLabel : ""}
      </span>
    </>
  );
}
