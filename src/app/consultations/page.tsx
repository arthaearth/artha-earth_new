import type { Metadata } from "next";
import { ConsultationsGrid } from "../../components/sections/ConsultationsGrid";
import { SiteHeader } from "../../components/sections/SiteHeader";

export const metadata: Metadata = { title: "Консультації — Artha & Earth" };

export default function ConsultationsPage() {
  return (
    <>
      <SiteHeader solid />
      <main>
        <ConsultationsGrid />
      </main>
    </>
  );
}
