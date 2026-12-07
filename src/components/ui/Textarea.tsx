import { useId, type TextareaHTMLAttributes } from "react";
import { FieldError } from "./FieldError";

type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  hint?: string;
  /** Текст помилки. Коли він є, поле отримує aria-invalid і aria-describedby, а підказка ховається. */
  error?: string;
  /** Підкреслене поле для бежевого фону. */
  onPaper?: boolean;
};

/** Багаторядкове поле. Межа інтерактивного елемента: ink-muted (≥ 3:1), при помилці danger. */
export function Textarea({ label, hint, error, onPaper, className, id, ...rest }: Props) {
  const auto = useId();
  const fieldId = id ?? auto;
  const noteId = error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined;
  const border = error
    ? onPaper ? "border-danger-on-paper" : "border-danger"
    : onPaper ? "border-ink-on-paper-muted/65" : "border-ink-muted";
  return (
    <div className={["flex flex-col gap-2", className].filter(Boolean).join(" ")}>
      <label htmlFor={fieldId} className={["text-caption font-medium uppercase", onPaper ? "text-ink-on-paper-soft" : "text-ink-soft"].join(" ")}>
        {label}
      </label>
      <textarea
        id={fieldId}
        rows={5}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={noteId}
        className={[
          "min-h-32 scroll-mt-32 resize-y text-body-sm transition-colors disabled:cursor-not-allowed disabled:opacity-45",
          border,
          onPaper
            ? "rounded-none border-0 border-b bg-transparent px-0 py-3 text-ink-on-paper placeholder:text-ink-on-paper-muted hover:border-ink-on-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-deep"
            : "rounded-control border bg-canvas-deep/60 px-4 py-3 text-ink placeholder:text-ink-muted hover:border-ink-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft focus-visible:border-accent-soft",
        ].join(" ")}
        {...rest}
      />
      {error ? (
        <FieldError id={noteId} onPaper={onPaper}>{error}</FieldError>
      ) : hint ? (
        <p id={noteId} className={["text-caption", onPaper ? "text-ink-on-paper-muted" : "text-ink-muted"].join(" ")}>{hint}</p>
      ) : null}
    </div>
  );
}
