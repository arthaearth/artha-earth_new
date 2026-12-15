import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getWork, listWork } from "@/lib/work";
import { WorkCasePage } from "@/components/pages/work";

export async function generateStaticParams() {
  const slugs = (await listWork()).map((w) => ({ slug: w.slug }));
  // Cache Components вимагає хоча б один результат; без кейсів це адреса, що дає 404.
  return slugs.length ? slugs : [{ slug: "none" }];
}

export async function generateMetadata({ params }: PageProps<"/ru/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const work = await getWork(slug);
  if (!work) return {};
  const { item } = work;
  return pageMetadata({ lang: "ru", path: `/work/${slug}`, title: `${item.title} — Artha & Earth`, description: item.summary, image: item.ogImage ?? item.cover ?? undefined });
}

export default async function Page({ params }: PageProps<"/ru/work/[slug]">) {
  const { slug } = await params;
  return <WorkCasePage lang="ru" slug={slug} />;
}
