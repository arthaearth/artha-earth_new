import type { HTMLAttributes } from "react";

/** Декоративна золота лінія-розділювач (токен line, 60%): розпливається з обох країв. `onPaper`: темніше золото для бежевого фону. Довжину задає секція через `className` (`max-w-*`). */
export function Divider({ className, onPaper, ...rest }: { className?: string; onPaper?: boolean } & Omit<HTMLAttributes<HTMLDivElement>, "className">) {
  return (
    <div
      aria-hidden="true"
      {...rest}
      className={[
        "pointer-events-none h-px w-full bg-linear-to-r from-transparent to-transparent",
        onPaper ? "via-line-deep" : "via-line/60",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    />
  );
}
