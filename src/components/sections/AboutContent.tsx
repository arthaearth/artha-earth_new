"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { AboutHero } from "./AboutHero";
import { AboutStory } from "./AboutStory";
import { localePath, type Lang } from "@/i18n";

/** Блок «Про мене»: перший екран і історія, що розгортається кнопкою «Читати далі». Коли блок повністю покидає екран, історія сама згортається. */
export function AboutContent({ lang, embedded = false }: { lang: Lang; embedded?: boolean }) {
  const [open, setOpen] = useState(false);
  // окрема сторінка /about показує всю історію одразу, без «Читати далі»
  const expanded = !embedded;

  // після оновлення сторінки (і повернення з кешу браузера) усе в згорнутому стані: браузер міг відновити відкриті «Читати повністю»
  useEffect(() => {
    if (expanded) return;
    const collapse = () => {
      setOpen(false);
      document.querySelectorAll<HTMLDetailsElement>("#story-content details[open]").forEach((d) => (d.open = false));
    };
    collapse();
    const onShow = (e: PageTransitionEvent) => e.persisted && collapse();
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, [expanded]);

  // коли історія згортається, закриваємо й розкриті в ній описи
  useEffect(() => {
    if (open || expanded) return;
    document.querySelectorAll<HTMLDetailsElement>("#story-content details[open]").forEach((d) => (d.open = false));
  }, [open, expanded]);

  useEffect(() => {
    if (!open) return;
    const el = document.getElementById("about");
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) return;
      const above = entry.boundingClientRect.bottom < 0;
      const next = el.nextElementSibling;
      const before = next?.getBoundingClientRect().top ?? 0;
      flushSync(() => setOpen(false));
      // блок був над екраном: повертаємо решту сторінки на те саме місце (браузер без прив'язки прокрутки інакше стрибне)
      if (above && next) window.scrollBy(0, next.getBoundingClientRect().top - before);
    }, { rootMargin: "-1px" });
    io.observe(el);
    return () => io.disconnect();
  }, [open]);

  return (
    <AboutHero lang={lang} embedded={embedded} expanded={expanded} moreHref={embedded ? localePath(lang, "/about") : undefined} open={open} onToggle={() => setOpen((v) => !v)}>
      {!embedded && <AboutStory lang={lang} open={open || expanded} detailsOpen={expanded} />}
    </AboutHero>
  );
}
