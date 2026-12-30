"use client";

import { useEffect } from "react";

/**
 * Безперервні ефекти першого екрана (SVG-димка, промені, орбіта янтри) рахуються, навіть коли екран уже прогорнули.
 * Поки його не видно, ставимо їх на паузу: сторінка нижче відгукується швидше, особливо на телефоні.
 * CSS-анімації зупиняє атрибут `data-offscreen` (правило в globals.css), SMIL — `pauseAnimations()`.
 * При «менше руху» SMIL уже стоїть на паузі й не відновлюється.
 */
export function PauseOffscreen() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    if (!hero) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const svgs = () => hero.querySelectorAll("svg");
    const io = new IntersectionObserver(([e]) => {
      const off = !e.isIntersecting;
      if (off) hero.setAttribute("data-offscreen", "");
      else hero.removeAttribute("data-offscreen");
      if (calm) return;
      svgs().forEach((s) => (off ? s.pauseAnimations() : s.unpauseAnimations()));
    });
    io.observe(hero);
    return () => io.disconnect();
  }, []);
  return null;
}
