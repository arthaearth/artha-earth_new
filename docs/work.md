# Колекція кейсів (Keystatic)

Кейси лежать у Keystatic: колекція **Work** (`keystatic.config.ts`), файли `content/work/<slug>.mdoc`, картинки `public/images/work/<slug>/` і `public/images/work-text/<slug>/`. Публічних сторінок кейсів на сайті немає: це сайт консультацій. Сторінки `/work` були й прибрані (їх можна повернути з історії Git, коміт `b7a5599`).

## Адмінка
- `/keystatic`: на живому сайті вхід через GitHub, збереження йдуть у `main`. Шапки й футера сайту в адмінці немає (`SiteChrome`).
- Локально (`npm run dev`) адмінка працює з файлами; GitHub-режим локально: `NEXT_PUBLIC_KEYSTATIC_GITHUB=1 npm run dev`, адреса `http://127.0.0.1:3000/keystatic` (потрібно один раз, щоб створити GitHub App). Змінні `KEYSTATIC_*` записуються у `.env` і додаються у Vercel.

## Модель кейсу (для промпту)
| Поле (ключ) | Підпис в адмінці | Тип | Обовʼязкове | Підказка | Приклад |
| --- | --- | --- | --- | --- | --- |
| `title` (і адреса) | Title / URL name | текст до 60 символів, slug | так | Назва кейсу; адреса з маленьких латинських літер і дефісів | Moving to a new city: a year of decisions → `/work/moving-to-a-new-city` |
| `summary` | Short description | текст до 160 символів | так | 1–2 речення для списку й превʼю посилань | A client chose where to live with the help of a Vastu and Jyotish reading. |
| `category` | Direction | вибір: jyotish, numerology, vastu, ayurveda, prashna | так | Основний напрям консультації | Jyotish |
| `year` | Year | ціле число 2000–2100 | ні | Чотири цифри | 2025 |
| `content` | Case text | документ (заголовки H2–H3, списки, цитати, посилання, картинки WebP до 1600 px) | ні | Запит, що досліджували, що змінилося | три розділи з заголовками |
| `cover` | Cover image | картинка WebP 1600 × 1000 (16:10), до 300 КБ | ні | Показується у списку й угорі кейсу | `cover.webp` |
| `ogImage` | Share image | картинка JPG або PNG 1200 × 630 | ні | Для превʼю посилання; без неї береться обкладинка | `ogImage.jpg` |
| `order` | Sort order | ціле число від 1 | ні | Менше число йде першим; порожнє: в кінці | 1 |
| `draft` | Draft | прапорець, за замовчуванням увімкнено | так | Увімкнено: кейс прихований, видно лише в превʼю | вимкнено для опублікованого |
