"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Плавна поява блоків при прокручуванні (один раз). Елементи з `data-reveal` нижче першого екрана ховаються й проявляються, коли потрапляють у видиму зону. Те, що вже на екрані або над ним, не чіпаємо; при «менше руху» нічого не робимо. */
export function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const vh = window.innerHeight;
    const targets = [...document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-reveal-state])")].filter(
      (el) => el.getBoundingClientRect().top > vh * 0.92,
    );
    if (targets.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          el.dataset.revealState = "shown";
          const done = () => delete el.dataset.revealState;
          el.addEventListener("transitionend", (e) => e.target === el && done());
          setTimeout(done, 1800);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const el of targets) {
      el.dataset.revealState = "pending";
      io.observe(el);
    }
    return () => {
      io.disconnect();
      for (const el of targets) delete el.dataset.revealState;
    };
  }, [pathname]);

  return null;
}
