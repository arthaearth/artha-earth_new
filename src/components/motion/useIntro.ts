"use client";

import { useRef, type RefObject } from "react";
import { CustomEase, gsap, useGSAP } from "@/lib/gsap";
import { splitWords } from "./splitWords";
import { tokenBezier, tokenPixels, tokenSeconds } from "./tokens";

// Ролі елементів першого екрана (`data-intro`), у порядку появи: label, title, divider, text, actions; media йде паралельно.

/**
 * Вихід першого екрана при відкритті сторінки (при «менше руху» лише проявлення без зсувів): мітка, заголовок по словах, лінія, текст, кнопки; фото розкривається згори вниз.
 * Усе вкладається в `--intro-duration`. До початку анімації елементи сховані CSS (`[data-intro]` у `globals.css`), тому екран не блимає;
 * при «менше руху» нічого не ховається й не рухається. Без скрипта CSS сам покаже елементи із запасом `--intro-failsafe`.
 */
export function useIntro(scope: RefObject<HTMLElement | null>, enabled = true) {
  const played = useRef(false);
  useGSAP(
    () => {
      const root = scope.current;
      if (!enabled || !root) return;
      const mm = gsap.matchMedia();
      // «Менше руху» (calm): лише плавне проявлення, без зсувів і розкриття; вихід той самий за часом.
      mm.add({ move: "(prefers-reduced-motion: no-preference)", calm: "(prefers-reduced-motion: reduce)" }, (context) => {
        const calm = Boolean(context.conditions?.calm);
        const all = Array.from(root.querySelectorAll<HTMLElement>("[data-intro]"));
        if (all.length === 0 || played.current) return;
        // Кнопки й посилання мають власні CSS-переходи: на час виходу вимикаємо їх, щоб вони не змагалися з GSAP.
        const still = (el: Element) => ((el as HTMLElement).style.transition = "none");
        for (const el of all) {
          el.dataset.introState = "run";
          still(el);
        }

        const total = tokenSeconds("--intro-duration");
        const dist = calm ? 0 : tokenPixels("--reveal-distance");
        const ease = CustomEase.create("intro", tokenBezier("--reveal-ease"));
        const shown = (role: string) =>
          all.filter((el) => el.dataset.intro === role && el.getClientRects().length > 0);

        // Нижче «натуральний» час у відносних одиницях; увесь рядок потім стискається до `--intro-duration`.
        const tl = gsap.timeline({ defaults: { ease, duration: 0.6 }, onComplete: finish });
        const parts: Element[] = [];
        const fade = { opacity: 0, y: dist };

        shown("label").forEach((el, i) => tl.fromTo(el, fade, { opacity: 1, y: 0 }, i * 0.1));

        shown("title").forEach((el, i) => {
          const words = splitWords(el);
          parts.push(...words);
          gsap.set(words, fade);
          gsap.set(el, { opacity: 1 });
          tl.to(words, { opacity: 1, y: 0, stagger: 0.08 }, 0.15 + i * 0.1);
        });

        shown("divider").forEach((el) =>
          calm
            ? tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.7 }, 0.5)
            : tl.fromTo(el, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7 }, 0.5),
        );

        shown("text").forEach((el, i) => tl.fromTo(el, fade, { opacity: 1, y: 0 }, 0.6 + i * 0.12));

        shown("actions").forEach((el) => {
          const kids = Array.from(el.children);
          kids.forEach(still);
          parts.push(...kids);
          gsap.set(kids, fade);
          gsap.set(el, { opacity: 1 });
          tl.to(kids, { opacity: 1, y: 0, stagger: 0.12 }, 1.0);
        });

        shown("media").forEach((el) =>
          calm
            ? tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 1.2 }, 0)
            : tl.fromTo(el, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2 }, 0),
        );

        if (total > 0) tl.duration(total);
        else tl.progress(1);

        function finish() {
          for (const el of all) el.dataset.introState = "done";
          gsap.set([...all, ...parts], { clearProps: "opacity,transform,clipPath,transition" });
          played.current = true;
        }
        return () => {
          for (const el of all) delete el.dataset.introState;
        };
      });
    },
    { scope, dependencies: [enabled] },
  );
}
