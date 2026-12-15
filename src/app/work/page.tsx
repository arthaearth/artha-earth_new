import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { WorkListPage } from "@/components/pages/work";

export const metadata: Metadata = pageMetadata({ lang: "uk", path: "/work", title: "Роботи — Artha & Earth", description: "Кейси консультацій з Джйотіш, нумерології, Васту й Аюрведи: з чим приходили, що досліджували й що змінилося." });

export default function Page() {
  return <WorkListPage lang="uk" />;
}
