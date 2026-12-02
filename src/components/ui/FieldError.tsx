import type { ReactNode } from "react";

/**
 * Текст помилки під полем. Перед текстом візуально прихований префікс «Помилка:»,
 * щоб екранний читач розумів, що це помилка. Поле підключає його через aria-describedby.
 */
export function FieldError({ id, children, onPaper }: { id?: string; children: ReactNode; onPaper?: boolean }) {
  return (
    <p id={id} className={["text-caption font-medium", onPaper ? "text-danger-on-paper" : "text-danger"].join(" ")}>
      <span className="sr-only">Помилка: </span>
      {children}
    </p>
  );
}
