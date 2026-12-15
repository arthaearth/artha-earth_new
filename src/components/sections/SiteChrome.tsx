"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Шапка й футер сайту. В адмінці Keystatic (/keystatic) їх немає: вона займає весь екран. */
export function SiteChrome({ header, footer, children }: { header: ReactNode; footer: ReactNode; children: ReactNode }) {
  const admin = usePathname().startsWith("/keystatic");
  return (
    <>
      {!admin && header}
      {children}
      {!admin && footer}
    </>
  );
}
