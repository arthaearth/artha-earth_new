import { Divider } from "../ui/Divider";
import { Spiral } from "./Spiral";

/** Верхній край секції: золота лінія, як на першому екрані. emblem: з маленькою спіраллю з логотипа посередині. */
export function SectionEdge({ variant = "emblem" }: { tone?: "paper" | "canvas"; variant?: "line" | "emblem" }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10">
      <Divider />
      {variant === "emblem" && (
        <span className="absolute left-1/2 top-4 flex -translate-x-1/2">
          <Spiral strokeWidth={1.4} className="size-6 text-line" />
        </span>
      )}
    </div>
  );
}
