import type { Ref } from "react";

export type ErrorItem = { id: string; text: string };

type Props = {
  title: string;
  errors: ErrorItem[];
  /** Ref нужен форме, чтобы перевести на сводку фокус после отправки. */
  ref?: Ref<HTMLDivElement>;
  onPaper?: boolean;
};

/** Зведення помилок над формою. Кожна помилка — посилання на своє поле; сам блок приймає фокус програмно (tabIndex -1). */
export function ErrorSummary({ title, errors, ref, onPaper }: Props) {
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="group"
      aria-labelledby="error-summary-title"
      className={[
        "mb-8 scroll-mt-32 border-l-4 p-5 focus-visible:outline-2 focus-visible:outline-offset-2",
        onPaper
          ? "border-danger-on-paper bg-paper-deep text-ink-on-paper focus-visible:outline-accent-deep"
          : "border-danger bg-canvas-deep text-ink focus-visible:outline-accent-soft",
      ].join(" ")}
    >
      <h3 id="error-summary-title" className="font-display text-title font-medium italic">
        {title}
      </h3>
      <ul className="mt-3 flex flex-col gap-1 text-body-sm">
        {errors.map((e) => (
          <li key={e.id}>
            <a
              href={`#${e.id}`}
              onClick={(ev) => {
                // переходимо прямо в поле, щоб курсор опинився в ньому
                const el = document.getElementById(e.id);
                if (el) {
                  ev.preventDefault();
                  el.focus();
                }
              }}
              className={["underline underline-offset-4", onPaper ? "text-danger-on-paper" : "text-danger"].join(" ")}
            >
              {e.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
