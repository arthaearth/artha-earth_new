import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

/** Єдине місце, де GSAP підключається й реєструє плагіни (без прокручування). Імпортуйте `gsap`, `SplitText`, `CustomEase`, `useGSAP` лише звідси, і лише в клієнтських компонентах (`"use client"`). Плагін ScrollTrigger підключає `src/lib/gsap-scroll.ts`. */
gsap.registerPlugin(useGSAP, CustomEase, SplitText);

export { gsap, CustomEase, SplitText, useGSAP };
