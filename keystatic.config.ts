import { collection, config, fields } from "@keystatic/core";

/** Репозиторій із вмістом: адмінка на живому сайті зберігає кейси прямо в його гілку main. */
export const GITHUB_REPO = "arthaearth/artha-earth_new" as const;

/**
 * Режим сховища. Локальний лише в `next dev` без змінної; на живому сайті (і в будь-якій збірці) GitHub.
 * Щоб створити GitHub App з локальної адмінки, один раз запустіть dev так: NEXT_PUBLIC_KEYSTATIC_GITHUB=1 npm run dev
 */
export const USE_GITHUB = process.env.NODE_ENV !== "development" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

/** Напрями кейсів: ключ у даних, підпис в адмінці (англійською). Українські й російські назви: src/lib/work.ts. */
export const WORK_CATEGORIES = [
  { label: "Jyotish", value: "jyotish" },
  { label: "Numerology", value: "numerology" },
  { label: "Vastu", value: "vastu" },
  { label: "Ayurveda", value: "ayurveda" },
  { label: "Prashna", value: "prashna" },
] as const;

export default config({
  storage: USE_GITHUB ? { kind: "github", repo: GITHUB_REPO } : { kind: "local" },
  ui: { brand: { name: "Artha & Earth" } },
  collections: {
    work: collection({
      label: "Work",
      path: "content/work/*",
      slugField: "title",
      format: { contentField: "content" },
      entryLayout: "content",
      // «Preview» в адмінці відкриває чернетку на сайті (режим превʼю доступний лише вам)
      previewUrl: "/api/preview/start?branch={branch}&to=/preview/work/{slug}",
      schema: {
        // 1. Те, що заповнюється для кожного кейсу
        title: fields.slug({
          name: {
            label: "Title",
            description: "Name of the case, up to 60 characters. Example: Moving to a new city: a year of decisions.",
            validation: { isRequired: true, length: { max: 60 } },
          },
          slug: {
            label: "URL name",
            description: "Made from the title. Lowercase Latin letters and hyphens. It becomes the page address: /work/moving-to-a-new-city.",
          },
        }),
        summary: fields.text({
          label: "Short description",
          description: "One or two sentences for the list of works and for link previews, up to 160 characters. Example: A client chose where to live with the help of a Vastu and Jyotish reading.",
          multiline: true,
          validation: { isRequired: true, length: { max: 160 } },
        }),
        category: fields.select({
          label: "Direction",
          description: "The main direction of the consultation. Pick one from the list.",
          options: [...WORK_CATEGORIES],
          defaultValue: "jyotish",
        }),
        year: fields.integer({
          label: "Year",
          description: "Four digits. Example: 2025.",
          validation: { min: 2000, max: 2100 },
        }),
        content: fields.document({
          label: "Case text",
          description: "Main text of the case page: what the question was, what we explored, what changed. Use headings for parts. Images in the text: WebP, up to 1600 px wide.",
          formatting: { inlineMarks: { bold: true, italic: true }, listTypes: true, headingLevels: [2, 3], blockTypes: { blockquote: true } },
          links: true,
          dividers: true,
          images: { directory: "public/images/work-text", publicPath: "/images/work-text/" },
        }),
        // 2. Картинки
        cover: fields.image({
          label: "Cover image",
          description: "WebP, 1600 × 1000 px (16:10), up to 300 KB. Shown on the list of works and at the top of the case.",
          directory: "public/images/work",
          publicPath: "/images/work/",
        }),
        coverAlt: fields.text({
          label: "Cover image description (alt text)",
          description: "One short sentence that says what is in the cover image, for people who cannot see it and for screen readers. Example: “Misty spruce forest on a mountain slope”. Do not start with “Image of”. Leave empty only if the image is purely decorative.",
        }),
        ogImage: fields.image({
          label: "Share image",
          description: "JPG or PNG, 1200 × 630 px. Shown when the link is shared in messengers and social networks. Optional: the cover is used if empty.",
          directory: "public/images/work",
          publicPath: "/images/work/",
        }),
        // 3. Порядок і чернетка
        order: fields.integer({
          label: "Sort order",
          description: "Whole number, the smaller comes first. Example: 1 is the first case on the list. Leave empty to put the case last.",
          validation: { min: 1 },
        }),
        draft: fields.checkbox({
          label: "Draft",
          description: "Ticked: the case is hidden from the live site, only you can see it with Preview. Untick and save to publish; it appears on the site in 1–2 minutes.",
          defaultValue: true,
        }),
      },
    }),
  },
});
