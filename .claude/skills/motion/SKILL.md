---
name: motion
description: Правила руху на сайті Artha & Earth: де живе код анімацій і "use client", поява при скролі, сітка кейсів, мікровзаємодії на Tailwind, перехід між сторінками через ViewTransition, reduced motion, тривалості, правило «після повернення назад усе видно». Використовуй, коли додаєш чи міняєш анімацію, рух, появу блоків, hover/focus/pressed. Доповнює скіли gsap-*: загальних правил GSAP тут немає.
---

# Рух на сайті

Скіл про наші правила. Як користуватися GSAP, `useGSAP`, ScrollTrigger і `matchMedia`, дивись у `gsap-*`. Повний опис і пояснення: розділ «Рух» у `CLAUDE.md` і `src/components/motion/README.md`.

## Де живе код
- Підключення й реєстрація плагінів GSAP лише в `src/lib/gsap.ts` (`gsap`, `useGSAP`, `SplitText`, `CustomEase`). `ScrollTrigger` лише в `src/lib/gsap-scroll.ts`, щоб сторінки без скролу його не вантажили. Імпортуй звідти, не з `gsap` напряму.
- Код анімацій лише в `src/components/motion/` (`tokens.ts`, `splitWords.ts`, `useIntro.ts`, `IntroSequence.tsx`, `ScrollReveal.tsx`).
- `"use client"` ставимо тільки у файлах `motion/`, які використовують хуки або DOM (`useIntro`, `IntroSequence`, `ScrollReveal`). Секції в `src/components/sections/` лишаються серверними: вони лише обгортають вміст (`<IntroSequence>`) і ставлять атрибути. Не додавай `"use client"` секції заради анімації: винеси логіку в обгортку в `motion/`.
- `useGSAP` завжди з `scope`, щоб усе прибиралося при виході зі сторінки.
- Значення (тривалості, відстані, криві, затримки) беремо з `--reveal-*`, `--intro-*`, `--parallax-shift` у `@theme static` у `globals.css` через `tokens.ts`. Чисел у коді немає. Нове значення спершу токен (скіл `use-tokens`).
- Анімуємо лише `transform` і `opacity`.

## Вихід першого екрана
Атрибути `data-intro="label|title|divider|text|actions|media"`. Серверну секцію обгорни `IntroSequence`, клієнтську підключи хуком `useIntro(ref)`. Усе вкладається в `--intro-duration` (1,4 с). Секція нижче першого екрана (`embedded`) `data-intro` не ставить, а ставить `data-reveal`. CSS ховає `[data-intro]`, а запасна анімація показує їх сама, якщо скрипт не запустився: не ламай це.

## Поява при скролі і сітка кейсів
- Атрибут `data-reveal` на елементі: `slide`, `fade`, `title` (по словах), `draw` (лінія), `media` (фото). `data-parallax` на обгортці картинки.
- Нова секція: `title` на заголовок, `draw` на лінію, `slide` на блоки, абзаци й елементи списків. Не став `data-reveal` на предка й нащадка одночасно.
- Сітка кейсів (`WorkList`) і будь-які картки: `data-reveal="slide"` на кожній картці. Сусіди, що з'явилися разом, виходять по черзі (`--reveal-stagger`): окремий stagger писати не треба. Кожен елемент з'являється один раз.
- Логіку не міняй без потреби: `ScrollReveal` свідомо не використовує `ScrollTrigger.batch`/`once`, бо після стрибка частина елементів лишалася прихованою. ScrollTrigger там лише для паралаксу.

## Мікровзаємодії: Tailwind, без GSAP
- Hover, `focus-visible`, `active:` (pressed), disabled: лише класи Tailwind. Тривалість 150–300 мс: стандарт `transition duration-200 ease-out`, картки кейсів `duration-300`.
- Підйом і стиск лише з `motion-safe:` (`motion-safe:hover:-translate-y-px`, `motion-safe:active:scale-98`). Кільце фокуса: `outline-2 outline-transparent`, колір при `focus-visible`.
- Кожен інтерактивний компонент має історію Storybook зі станами; змінили стани, оновіть історію.

## Перехід між сторінками
- Це View Transitions API браузера, не GSAP. GSAP сторінки не чіпає: не анімує вихід сторінки, не перехоплює навігацію, не тримає стару сторінку на екрані.
- Усі посилання сайту (`NavLink`, `Button`, футер) звичайні `<a>`: кожен перехід повністю перезавантажує сторінку. Тому працює CSS `@view-transition { navigation: auto }` у `globals.css`: простий crossfade (`::view-transition-old/new(root)`, токени `--page-fade-out-duration` і `--page-fade-in-duration`). Шапка стоїть на місці: `viewTransitionName: "site-header"` у `SiteHeader` і стилі `::view-transition-*(site-header)`.
- React `<ViewTransition>` (див. `node_modules/next/dist/docs/01-app/02-guides/view-transitions.md`) спрацює лише на клієнтській навігації (`next/link`). Підключати його, якщо посилання стануть `next/link`: обгортка кожної сторінки (`<main>`), не layout.
- Не додавай перехідного руху (слайди, масштаб): лише прозорість. При «менше руху» crossfade лишається.
- Після зміни перевір: перехід `startViewTransition` справді запускається (подія `pagereveal`, `viewTransition` не `null`), вихід першого екрана після нього грає, після «Назад» усе видно.

## Reduced motion (`prefers-reduced-motion: reduce`)
Сайт не рухається; лишається плавне проявлення (`opacity`) і зміна кольору.
- GSAP: лише `gsap.matchMedia()` з умовами `move` і `calm`. У `calm`: `y = 0`, замість `clipPath` лише `opacity`, без паралаксу.
- SMIL-анімації SVG: `pauseAnimations()`.
- Tailwind: зсув і стиск лише з `motion-safe:`. Переходи кольору не вимикай (`motion-reduce:transition-none` не ставимо), крім змін розміру й поворотів.
- Кожна `animate-*` з `motion-reduce:animate-none`; адаптивна (`md:animate-*`) ще й з `md:motion-reduce:animate-none`.
- Перевірка: Playwright з `reducedMotion: 'reduce'`: жодного елемента з `transform` чи `clip-path`, нескінченних `getAnimations()` немає.

## Тривалості
- Поява (скрол, вихід першого екрана): 500–800 мс, добре помітна. Усе через токени `--reveal-*`.
- Мікровзаємодії: 150–300 мс.

## Правило: після повернення назад усе видно
Після переходу на іншу сторінку й повернення назад (Назад/Вперед, якір, відновлена прокрутка, перезавантаження посеред сторінки) усі блоки мають бути видно. Анімація не може лишати їх прозорими.
- Ховай лише те, що нижче першого екрана на момент ініціалізації. Усе, що вже на екрані або вище, лишається видимим.
- Без скрипта нічого не ховається; при помилці є запасний показ.
- Не покладайся на `once`/`batch`, які пропускають елементи після стрибка.
- Після зміни анімації перевір Playwright: прогортай сторінку, перейди на іншу, повернись `goBack()`, переконайся, що елементів з `opacity<1` серед досягнутих немає. Також стрибок донизу, якір `/#approach`, перезавантаження посеред сторінки, на 375 і 1440, uk і ru.

## Безперервні ефекти поза екраном
Безперервні анімації (CSS `animate-*`, SMIL, canvas) рахуються й поза екраном і гальмують тапи на телефоні. Першого екрана це стосується: `PauseOffscreen` ставить CSS і SMIL на паузу, поки його не видно, `GoldDust` зупиняє цикл через `IntersectionObserver`. Нова безперервна анімація мусить зупинятися, коли її не видно, і не вмикатися при «менше руху».
