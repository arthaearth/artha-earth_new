import { notFound } from "next/navigation";
import { cookies, draftMode } from "next/headers";
import { Suspense } from "react";
import type { Lang } from "@/i18n";
import { GITHUB_TOKEN_COOKIE, PREVIEW_BRANCH_COOKIE } from "@/lib/preview";
import { getPreviewWork, getWork, listWork, previewReader } from "@/lib/work";
import { WorkCase } from "../sections/WorkCase";
import { WorkList } from "../sections/WorkList";

/** Список кейсів (/work). */
export async function WorkListPage({ lang }: { lang: Lang }) {
  return (
    <main>
      <WorkList lang={lang} items={await listWork()} />
    </main>
  );
}

/** Сторінка опублікованого кейсу (/work/slug). Чернетка дає 404. */
export async function WorkCasePage({ lang, slug }: { lang: Lang; slug: string }) {
  const work = await getWork(slug);
  if (!work) notFound();
  return <WorkCase lang={lang} item={work.item} content={work.content} />;
}

async function PreviewCase({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!(await draftMode()).isEnabled) notFound();
  const jar = await cookies();
  const reader = previewReader(jar.get(GITHUB_TOKEN_COOKIE)?.value, jar.get(PREVIEW_BRANCH_COOKIE)?.value ?? "main");
  if (!reader) notFound();
  const work = await getPreviewWork(slug, reader);
  if (!work) notFound();
  return <WorkCase lang="uk" item={work.item} content={work.content} preview />;
}

/** Превʼю кейсу (/preview/work/slug), зокрема чернетки: лише в режимі превʼю й після входу через GitHub. */
export function WorkPreviewPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense>
      <PreviewCase params={params} />
    </Suspense>
  );
}
