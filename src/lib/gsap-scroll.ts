import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap, CustomEase, useGSAP } from "./gsap";

/** GSAP з ScrollTrigger для анімацій при прокручуванні. Окремо від `gsap.ts`, щоб код першого екрана (`useIntro`) не залежав від цього плагіна. */
gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger, CustomEase, useGSAP };
