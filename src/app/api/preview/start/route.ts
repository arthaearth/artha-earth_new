import { cookies, draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { USE_GITHUB } from "../../../../../keystatic.config";
import { GITHUB_TOKEN_COOKIE, PREVIEW_BRANCH_COOKIE } from "@/lib/preview";

/** Вмикає режим превʼю. Викликає кнопка Preview в адмінці: /api/preview/start?branch=main&to=/preview/work/slug. Без входу через GitHub не працює. */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const branch = params.get("branch") ?? "";
  const to = params.get("to") ?? "";
  // лише власні адреси превʼю й нормальні назви гілок (без відкритого перенаправлення)
  if (!/^\/preview\/work\/[a-z0-9-]+$/.test(to) || !/^[\w./-]{1,100}$/.test(branch)) {
    return new Response("Bad request", { status: 400 });
  }
  const jar = await cookies();
  if (USE_GITHUB && !jar.get(GITHUB_TOKEN_COOKIE)?.value) {
    return new Response("Sign in at /keystatic first", { status: 401 });
  }
  (await draftMode()).enable();
  jar.set(PREVIEW_BRANCH_COOKIE, branch, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/" });
  redirect(to);
}
