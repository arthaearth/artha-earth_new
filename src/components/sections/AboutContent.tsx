"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { AboutHero } from "./AboutHero";
import { AboutStory } from "./AboutStory";

/** Блок «Про мене»: перший екран і історія, що розгортається кнопкою «Читати далі». Коли блок повністю покидає екран, історія сама згортається. */
export function AboutContent({ embedded = false }: { embedded?: boolean }) {
  const [open, setOpen] = useState(false);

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
    <AboutHero embedded={embedded} open={open} onToggle={() => setOpen((v) => !v)}>
      <AboutStory open={open} />
    </AboutHero>
  );
}
