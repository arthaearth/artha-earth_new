import type { ReactNode } from "react";

/** Текст помилки під полем. Колір `danger`; читається екранним читачем через aria-describedby поля. */
export function FieldError({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p id={id} className="text-caption font-medium text-danger">
      {children}
    </p>
  );
}
