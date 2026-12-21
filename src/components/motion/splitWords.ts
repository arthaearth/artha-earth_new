import { SplitText } from "@/lib/gsap";

/** Розбиває заголовок на слова для анімації. Слова позначаємо `data-word`: у `globals.css` кожне слово має власний градієнт тексту, бо під час руху воно окремий шар. Створюйте лише всередині `useGSAP`/`gsap.matchMedia()`: тоді розбиття повертається назад саме. */
export function splitWords(el: HTMLElement): HTMLElement[] {
  const split = SplitText.create(el, { type: "words" });
  for (const w of split.words) w.setAttribute("data-word", "");
  return split.words as HTMLElement[];
}
