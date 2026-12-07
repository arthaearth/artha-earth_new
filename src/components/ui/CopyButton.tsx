"use client";

import { useEffect, useState } from "react";
type Props = {
  /** Що копіюється в буфер. */
  text: string;
  label: string;
  /** Підпис після копіювання (на 2 секунди). */
  copiedLabel: string;
  onPaper?: boolean;
  disabled?: boolean;
  className?: string;
};

/** «Скопіювати»: кнопка-посилання без рамки. Кладе текст у буфер обміну й на мить змінює підпис; результат оголошує скрінрідер. Стани: default, hover, focus-visible, disabled. */
export function CopyButton({ text, label, copiedLabel, onPaper, disabled, className }: Props) {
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
      <button
        type="button"
        onClick={copy}
        disabled={disabled}
        className={[
          "inline-flex min-h-touch items-center text-body-sm font-semibold underline underline-offset-4 transition focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-45",
          onPaper
            ? "text-accent-deep hover:brightness-90 focus-visible:outline-accent-deep"
            : "text-accent-soft hover:brightness-125 focus-visible:outline-accent-soft",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {copied ? copiedLabel : label}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? copiedLabel : ""}
      </span>
    </>
  );
}
