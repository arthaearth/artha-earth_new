"use client";

import { usePathname } from "next/navigation";
import { CustomEase, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap-scroll";
import { splitWords } from "./splitWords";
import { tokenBezier, tokenNumber, tokenPixels, tokenSeconds } from "./tokens";

/**
 * Рух при прокручуванні (GSAP ScrollTrigger). Кожен елемент з'являється один раз, коли доходить до нижнього краю екрана.
 * Ставте на елемент `data-reveal`:
 *  - `slide` (підйом і поява) або `fade` (лише поява): сусідні елементи, що з'явилися разом (ряд карток, рядки списку), виходять по черзі;
 *  - `title`: заголовок з'являється по словах;
 *  - `draw`: лінія малюється зліва направо;
 *  - `media`: фото розкривається згори вниз.
 * Усередині фото `data-parallax` повільно зсувається за прокруткою.
 * Ховаємо лише те, що нижче першого екрана: усе, що вже на екрані або вище (повернення на сторінку, відновлена прокрутка), лишається видимим.
 * Без скрипта нічого не ховається. При «менше руху» елементи лише плавно проявляються: без зсувів, розкриття, паралаксу й безперервних SVG-анімацій. Тривалості, відстань і крива: `--reveal-*` і `--parallax-shift` у `@theme`.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // «Менше руху» (calm): без зсувів, розкриття й паралаксу; лишається лише плавне проявлення.
      mm.add({ move: "(prefers-reduced-motion: no-preference)", calm: "(prefers-reduced-motion: reduce)" }, (context) => {
        const calm = Boolean(context.conditions?.calm);
        if (calm) {
          // безперервні SVG-анімації (димка янтри) зупиняємо на початковому кадрі
          document.querySelectorAll("svg").forEach((svg) => svg.pauseAnimations());
        }
        const dist = calm ? 0 : tokenPixels("--reveal-distance");
        const dur = tokenSeconds("--reveal-duration");
        const drawDur = tokenSeconds("--reveal-draw-duration");
        const mediaDur = tokenSeconds("--reveal-media-duration");
        const stagger = tokenSeconds("--reveal-stagger");
        const wordStagger = tokenSeconds("--reveal-word-stagger");
        const shift = tokenNumber("--parallax-shift");
        const ease = CustomEase.create("reveal", tokenBezier("--reveal-ease"));
        const fold = window.innerHeight * 0.92;

        // CSS-переходи кнопок і карток на час появи вимикаємо, щоб вони не змагалися з GSAP.
        const still = (els: Element[]) => els.forEach((el) => ((el as HTMLElement).style.transition = "none"));
        const release = (els: Element[]) => gsap.set(els, { clearProps: "opacity,transform,clipPath,transition" });

        const below = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
          (el) => el.getClientRects().length > 0 && el.getBoundingClientRect().top > fold,
        );
        const kind = (el: HTMLElement) => el.dataset.reveal ?? "slide";

        // Підготовка: ховаємо те, що нижче першого екрана, і запам'ятовуємо, як це показати.
        type Item = { el: HTMLElement; play: () => void; snap: () => void; row?: boolean };
        const pending: Item[] = [];
        for (const el of below) {
          const k = kind(el);
          if (k === "title") {
            const words = splitWords(el);
            gsap.set(words, { opacity: 0, y: dist });
            pending.push({
              el,
              play: () => gsap.to(words, { opacity: 1, y: 0, duration: dur, ease, stagger: wordStagger, onComplete: () => release(words) }),
              snap: () => release(words),
            });
          } else if (k === "draw" || k === "media") {
            const length = k === "draw" ? drawDur : mediaDur;
            // з рухом лінія й фото розкриваються; при «менше руху» лише проявляються
            gsap.set(el, calm ? { opacity: 0 } : { clipPath: k === "draw" ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 100% 0%)" });
            pending.push({
              el,
              play: () =>
                gsap.to(el, { ...(calm ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }), duration: length, ease, onComplete: () => release([el]) }),
              snap: () => release([el]),
            });
          } else {
            still([el]);
            gsap.set(el, { opacity: 0, y: k === "slide" ? dist : 0 });
            pending.push({ el, play: () => undefined, snap: () => release([el]), row: true });
          }
        }

        // Показуємо елемент, коли він доходить до нижнього краю екрана (або сторінка докручена донизу): один раз.
        // Те, що опинилося вище екрана (стрибок за якорем, відновлена прокрутка), показуємо одразу, без руху.
        const check = () => {
          if (pending.length === 0) return;
          const vh = window.innerHeight;
          const atEnd = window.scrollY + vh >= document.documentElement.scrollHeight - 2;
          const rows: HTMLElement[] = [];
          for (let i = pending.length - 1; i >= 0; i--) {
            const it = pending[i];
            const r = it.el.getBoundingClientRect();
            if (!(r.top < vh * 0.9 || (atEnd && r.top < vh))) continue;
            pending.splice(i, 1);
            if (r.bottom < 0) it.snap();
            else if (it.row) rows.unshift(it.el);
            else it.play();
          }
          if (rows.length) {
            gsap.to(rows, { opacity: 1, y: 0, duration: dur, ease, stagger, overwrite: true, onComplete: () => release(rows) });
          }
        };
        let frame = 0;
        const onScroll = () => {
          cancelAnimationFrame(frame);
          frame = requestAnimationFrame(check);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        frame = requestAnimationFrame(check);

        // фото трохи рухається за прокруткою: збільшення з запасом, щоб краї не відкривалися
        for (const el of Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"))) {
          const frame = el.parentElement;
          if (!frame || shift === 0 || calm) continue;
          gsap.fromTo(
            el,
            { yPercent: -shift, scale: 1 + (shift * 2.2) / 100 },
            { yPercent: shift, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true } },
          );
        }

        // висота сторінки змінюється (картки розкриваються, підвантажуються картинки): перераховуємо положення
        let timer: ReturnType<typeof setTimeout> | undefined;
        const ro = new ResizeObserver(() => {
          clearTimeout(timer);
          timer = setTimeout(() => {
            ScrollTrigger.refresh();
            onScroll();
          }, 200);
        });
        ro.observe(document.body);
        return () => {
          clearTimeout(timer);
          ro.disconnect();
          cancelAnimationFrame(frame);
          window.removeEventListener("scroll", onScroll);
          window.removeEventListener("resize", onScroll);
        };
      });
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
