import { cookies, draftMode } from "next/headers";
import { PREVIEW_BRANCH_COOKIE } from "@/lib/preview";

/** Вимикає режим превʼю (кнопка у смузі превʼю) і повертає в адмінку. */
export async function POST(request: Request) {
  (await draftMode()).disable();
  (await cookies()).delete(PREVIEW_BRANCH_COOKIE);
  return Response.redirect(new URL("/keystatic", request.url), 303);
}
