import { connection } from "next/server";
import { Suspense } from "react";
import KeystaticApp from "./KeystaticApp";

/** Адмінка живе під одним адресом з підсторінками (/keystatic/branch/…): це сторінка редактора, не сайту, тож вона не prerender-иться, а будується на запит. */
export const instant = false;

async function Admin() {
  await connection();
  return <KeystaticApp />;
}

export default function Page() {
  return (
    <Suspense>
      <Admin />
    </Suspense>
  );
}
