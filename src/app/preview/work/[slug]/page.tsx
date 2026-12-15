import type { Metadata } from "next";
import { WorkPreviewPage } from "@/components/pages/work";

export const metadata: Metadata = { title: "Превʼю кейсу — Artha & Earth", robots: { index: false, follow: false } };

/** Превʼю завжди на запит (режим превʼю й токен приходять із cookie), тож сторінка не prerender-иться. */
export const instant = false;

export default function Page({ params }: PageProps<"/preview/work/[slug]">) {
  return <WorkPreviewPage params={params} />;
}
