"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { AboutHero } from "./AboutHero";
import { AboutStory } from "./AboutStory";
import type { Lang } from "@/i18n";

/** Блок «Про мене»: перший екран і історія, що розгортається кнопкою «Дізнатися більше». Коли блок повністю покидає екран, історія сама згортається. */
export function AboutContent({ lang, embedded = false }: { lang: Lang; embedded?: boolean }) {
  const [open, setOpen] = useState(false);

  // після оновлення сторінки (і повернення з кешу браузера) усе в згорнутому стані:
  useEffect(() => {
    const collapse = () => {
      setOpen(false);
    };
    collapse();
    const onShow = (e: PageTransitionEvent) => e.persisted && collapse();
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);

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

  // «Згорнути» внизу історії згортаємо й повертаємо до початку блоку
  const closeAndTop = () => {
    flushSync(() => setOpen(false));
    const el = document.getElementById("about");
    if (embedded && el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0), behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <AboutHero lang={lang} embedded={embedded} open={open} onToggle={() => setOpen((v) => !v)}>
      <AboutStory lang={lang} open={open} onClose={closeAndTop} />
    </AboutHero>
  );
}
