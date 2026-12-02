"use client";

import { useState } from "react";
import { AboutHero } from "./AboutHero";
import { AboutStory } from "./AboutStory";

/** Сторінка «Про мене»: перший екран і історія, що розгортається кнопкою «Читати далі» біля тексту. */
export function AboutContent() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <AboutHero open={open} onToggle={() => setOpen((v) => !v)} />
      <AboutStory open={open} />
    </>
  );
}
