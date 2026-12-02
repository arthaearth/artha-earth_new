import { useId, type TextareaHTMLAttributes } from "react";
import { FieldError } from "./FieldError";

type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; hint?: string; error?: string };

/** Багаторядкове поле. Межа інтерактивного елемента: ink-muted (≥ 3:1), при помилці danger. */
export function Textarea({ label, hint, error, className, id, ...rest }: Props) {
  const auto = useId();
  const fieldId = id ?? auto;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  return (
    <div className={["flex flex-col gap-2", className].filter(Boolean).join(" ")}>
      <label htmlFor={fieldId} className="text-caption font-medium uppercase text-ink-soft">
        {label}
      </label>
      <textarea
        id={fieldId}
        rows={5}
        aria-invalid={error ? true : undefined}
        aria-describedby={[errorId, hintId].filter(Boolean).join(" ") || undefined}
        className={[
          "min-h-32 resize-y rounded-control border bg-canvas-deep/60 px-4 py-3 text-body-sm text-ink",
          error ? "border-danger" : "border-ink-muted",
          "placeholder:text-ink-muted transition-colors hover:border-ink-soft",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft focus-visible:border-accent-soft",
          "disabled:cursor-not-allowed disabled:opacity-45",
        ].join(" ")}
        {...rest}
      />
      {error && <FieldError id={errorId}>{error}</FieldError>}
      {hint && (
        <p id={hintId} className="text-caption text-ink-muted">
          {hint}
        </p>
      )}
    </div>
  );
}
