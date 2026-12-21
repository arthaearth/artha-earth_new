"use client";

import { useId, useState, type ChangeEvent, type SelectHTMLAttributes } from "react";
import { UI } from "@/i18n/ui";
import { useLang } from "@/i18n/LangContext";
import { FieldError } from "./FieldError";

type Props = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  options: readonly string[];
  placeholder?: string;
  hint?: string;
  error?: string;
  /** Підкреслене поле для бежевого фону. */
  onPaper?: boolean;
};

/** Вибір зі списку (звичайний select: добре працює на телефоні й з клавіатури). */
export function Select({ label, options, placeholder, hint, error, onPaper, className, id, onChange, defaultValue, ...rest }: Props) {
  const t = UI[useLang()];
  const auto = useId();
  const fieldId = id ?? auto;
  const noteId = error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined;
  // поки обрано заглушку, текст приглушений, як placeholder в полях вводу
  const [empty, setEmpty] = useState(defaultValue === undefined || defaultValue === "");
  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setEmpty(e.target.value === "");
    onChange?.(e);
  };
  const border = error
    ? onPaper ? "border-danger-on-paper" : "border-danger"
    : onPaper ? "border-accent-deep/35" : "border-ink-muted";
  const text = onPaper
    ? empty ? "text-ink-on-paper-muted" : "text-ink-on-paper"
    : "text-ink";
  return (
    <div className={["flex flex-col gap-2", className].filter(Boolean).join(" ")}>
      <label htmlFor={fieldId} className={["text-caption font-medium uppercase", onPaper ? "text-ink-on-paper-soft" : "text-ink-soft"].join(" ")}>
        {label}
      </label>
      <div className="relative">
        <select
          id={fieldId}
          aria-invalid={error ? true : undefined}
          aria-describedby={noteId}
          defaultValue={defaultValue}
          onChange={handleChange}
          className={[
            "min-h-control w-full scroll-mt-32 appearance-none text-body-sm transition duration-200 ease-out motion-reduce:transition-none outline-2 outline-transparent disabled:cursor-not-allowed disabled:opacity-45",
            border,
            text,
            onPaper
              ? "rounded-none border-0 border-b bg-transparent px-0 pr-8 hover:border-accent-deep active:bg-ink-on-paper/5 focus-visible:outline-offset-4 focus-visible:outline-accent-deep"
              : "rounded-control border bg-canvas-deep px-4 pr-12 hover:border-ink-soft focus-visible:outline-offset-2 focus-visible:outline-accent-soft focus-visible:border-accent-soft",
          ].join(" ")}
          {...rest}
        >
          <option value="">{placeholder ?? t.selectPlaceholder}</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <svg aria-hidden="true" viewBox="0 0 12 8" className={["pointer-events-none absolute top-1/2 w-3 -translate-y-1/2", onPaper ? "right-1 text-accent-deep" : "right-4 text-accent-soft"].join(" ")} fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M1 1.5l5 5 5-5" />
        </svg>
      </div>
      {error ? (
        <FieldError id={noteId} onPaper={onPaper}>{error}</FieldError>
      ) : hint ? (
        <p id={noteId} className={["text-caption", onPaper ? "text-ink-on-paper-muted" : "text-ink-muted"].join(" ")}>{hint}</p>
      ) : null}
    </div>
  );
}
