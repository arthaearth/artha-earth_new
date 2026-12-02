import { useId, type SelectHTMLAttributes } from "react";
import { FieldError } from "./FieldError";

type Props = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  options: readonly string[];
  placeholder?: string;
  error?: string;
};

/** Вибір зі списку (звичайний select: добре працює на телефоні й з клавіатури). */
export function Select({ label, options, placeholder = "Оберіть", error, className, id, ...rest }: Props) {
  const auto = useId();
  const fieldId = id ?? auto;
  const errorId = error ? `${fieldId}-error` : undefined;
  return (
    <div className={["flex flex-col gap-2", className].filter(Boolean).join(" ")}>
      <label htmlFor={fieldId} className="text-caption font-medium uppercase text-ink-soft">
        {label}
      </label>
      <div className="relative">
        <select
          id={fieldId}
          aria-invalid={error ? true : undefined}
          aria-describedby={errorId}
          className={[
            "min-h-control w-full appearance-none rounded-control border bg-canvas-deep px-4 pr-12 text-body-sm text-ink",
            error ? "border-danger" : "border-ink-muted",
            "transition-colors hover:border-ink-soft",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft focus-visible:border-accent-soft",
            "disabled:cursor-not-allowed disabled:opacity-45",
          ].join(" ")}
          {...rest}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <svg aria-hidden="true" viewBox="0 0 12 8" className="pointer-events-none absolute right-4 top-1/2 w-3 -translate-y-1/2 text-accent-soft" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M1 1.5l5 5 5-5" />
        </svg>
      </div>
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </div>
  );
}
