/** Декоративна золота лінія-розділювач (токен line, 60%): той самий тон, що й короткі риски в картках. */
export function Divider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={[
        "pointer-events-none h-px w-full bg-linear-to-r from-transparent via-line/60 to-transparent",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    />
  );
}
