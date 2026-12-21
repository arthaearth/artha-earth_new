import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { FieldError } from "./FieldError";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & { children: ReactNode; error?: string };

/** Галочка згоди. Клік по тексту теж ставить галочку. */
export function Checkbox({ children, error, className, id, ...rest }: Props) {
  const auto = useId();
  const fieldId = id ?? auto;
  const errorId = error ? `${fieldId}-error` : undefined;
  return (
    <div className={["flex flex-col gap-2", className].filter(Boolean).join(" ")}>
      <label htmlFor={fieldId} className="group/check flex min-h-touch cursor-pointer items-start gap-3 text-body-sm text-ink-soft has-disabled:cursor-not-allowed has-disabled:opacity-45">
        <input
          id={fieldId}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={errorId}
          className={[
            "mt-0.5 size-6 shrink-0 cursor-pointer rounded-hairline border bg-canvas-deep accent-accent scheme-dark",
            // стани: наведення на підпис світлить межу, натискання трохи стискає, фокус зʼявляється плавно (200 мс)
            "transition duration-200 ease-out motion-reduce:transition-none motion-safe:active:scale-90 outline-2 outline-offset-2 outline-transparent",
            error ? "border-danger" : "border-ink-muted group-hover/check:border-ink-soft",
            "focus-visible:outline-accent-soft",
            "disabled:cursor-not-allowed",
          ].join(" ")}
          {...rest}
        />
        <span>{children}</span>
      </label>
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </div>
  );
}
