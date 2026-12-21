"use client";

import { useRef, type ReactNode } from "react";
import { useIntro } from "./useIntro";

/** Обгортка першого екрана для серверних секцій: нічого не додає в розкладку (`display: contents`), лише запускає вихід елементів із `data-intro` усередині. `enabled={false}` вимикає його (наприклад, коли секція стоїть не першою). */
export function IntroSequence({ children, enabled = true }: { children: ReactNode; enabled?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useIntro(ref, enabled);
  return (
    <div ref={ref} className="contents">
      {children}
    </div>
  );
}
