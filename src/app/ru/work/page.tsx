import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { WorkListPage } from "@/components/pages/work";

export const metadata: Metadata = pageMetadata({ lang: "ru", path: "/work", title: "Работы — Artha & Earth", description: "Кейсы консультаций по Джйотиш, нумерологии, Васту и Аюрведе: с чем приходили, что исследовали и что изменилось." });

export default function Page() {
  return <WorkListPage lang="ru" />;
}
