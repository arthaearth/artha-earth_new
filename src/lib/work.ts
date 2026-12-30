import { cacheLife } from "next/cache";
import { createReader } from "@keystatic/core/reader";
import { createGitHubReader } from "@keystatic/core/reader/github";
import type { Lang } from "@/i18n";
import config, { GITHUB_REPO, USE_GITHUB } from "../../keystatic.config";

/** Кейс для списку й сторінки. Тексти кейсів живуть у Keystatic (content/work), мова вмісту одна. */
export type WorkItem = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  year: number | null;
  cover: string | null;
  /** Опис обкладинки для скрінрідерів; порожній, якщо картинка суто декоративна. */
  coverAlt: string;
  ogImage: string | null;
  order: number | null;
  draft: boolean;
};

export const CATEGORY_LABEL: Record<Lang, Record<string, string>> = {
  uk: { jyotish: "Джйотіш", numerology: "Нумерологія", vastu: "Васту", ayurveda: "Аюрведа", prashna: "Прашна" },
  ru: { jyotish: "Джйотиш", numerology: "Нумерология", vastu: "Васту", ayurveda: "Аюрведа", prashna: "Прашна" },
};

/** Читання з файлів репозиторію: так збирається публічний сайт (кожна нова публікація запускає нову збірку). */
const fileReader = () => createReader(process.cwd(), config);
/** Усе, що потрібно кейсам від читача: колекції (файловий і GitHub-читач однакові за цим). */
type Reader = Pick<ReturnType<typeof fileReader>, "collections">;

/** Читання з GitHub для превʼю: токен і гілка належать лише тому, хто увійшов в адмінку. */
export function previewReader(token: string | undefined, branch: string): Reader | null {
  if (!USE_GITHUB) return fileReader();
  if (!token) return null;
  return createGitHubReader(config, { repo: GITHUB_REPO, ref: branch, token });
}

function byOrder(a: WorkItem, b: WorkItem) {
  const ao = a.order ?? Number.MAX_SAFE_INTEGER;
  const bo = b.order ?? Number.MAX_SAFE_INTEGER;
  return ao - bo || (b.year ?? 0) - (a.year ?? 0) || a.title.localeCompare(b.title, "uk");
}

const toItem = (slug: string, e: { title: string; summary: string; category: string; year: number | null; cover: string | null; coverAlt: string; ogImage: string | null; order: number | null; draft: boolean }): WorkItem => ({
  slug,
  title: e.title,
  summary: e.summary,
  category: e.category,
  year: e.year,
  cover: e.cover,
  coverAlt: e.coverAlt,
  ogImage: e.ogImage,
  order: e.order,
  draft: e.draft,
});

/** Опубліковані кейси за порядком. Чернетки сюди не потрапляють. Кеш: збірка читає файли один раз, нова публікація запускає нову збірку. */
export async function listWork(): Promise<WorkItem[]> {
  "use cache";
  cacheLife("max");
  const all = await fileReader().collections.work.all();
  return all.filter((x) => !x.entry.draft).map((x) => toItem(x.slug, x.entry)).sort(byOrder);
}

/** Опублікований кейс: картка й текст. Чернетка чи невідомий slug дають null. */
export async function getWork(slug: string) {
  "use cache";
  cacheLife("max");
  const entry = await fileReader().collections.work.read(slug);
  if (!entry || entry.draft) return null;
  return { item: toItem(slug, entry), content: await entry.content() };
}

/** Кейс для превʼю: читає з наданого reader, чернетки дозволені. */
export async function getPreviewWork(slug: string, reader: Reader) {
  const entry = await reader.collections.work.read(slug);
  if (!entry) return null;
  return { item: toItem(slug, entry), content: await entry.content() };
}
