import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "./gsap";

/** GSAP з ScrollTrigger для анімацій при прокручуванні. Окремо від `gsap.ts`, щоб сторінки без прокручуваних анімацій не вантажили цей плагін. */
gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
export { useGSAP } from "./gsap";
