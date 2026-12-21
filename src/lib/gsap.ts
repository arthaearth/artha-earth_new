import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

/** Єдине місце, де GSAP підключається й реєструє плагіни. Імпортуйте `gsap`, `ScrollTrigger` і `useGSAP` лише звідси, і лише в клієнтських компонентах (`"use client"`). */
gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };
