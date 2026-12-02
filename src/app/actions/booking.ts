"use server";

import { readValues, validateBooking, looksLikeEmail, type BookingState } from "@/lib/booking";

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/** Прибирає переноси рядків: захист від підміни заголовків листа. */
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");

const SEND_ERROR =
  "Не вдалося надіслати заявку. Спробуйте ще раз або напишіть мені в месенджер.";

/**
 * Приймає заявку з форми й надсилає її власниці сайту на пошту через Resend.
 * Адреса отримувача й ключ беруться зі змінних середовища Vercel, у коді їх немає:
 *   RESEND_API_KEY, CONTACT_EMAIL, необов'язково BOOKING_FROM.
 */
export async function submitBooking(_prev: BookingState, formData: FormData): Promise<BookingState> {
  // Приманка для ботів: людина це поле не бачить і не заповнює.
  if (typeof formData.get("website") === "string" && formData.get("website") !== "") {
    return { status: "success" };
  }

  const values = readValues(formData);
  const errors = validateBooking(values);
  if (Object.keys(errors).length > 0) return { status: "error", errors, values };

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;
  if (!apiKey || !to) {
    console.error("booking: RESEND_API_KEY або CONTACT_EMAIL не задано");
    return { status: "error", message: SEND_ERROR, values };
  }

  const from = process.env.BOOKING_FROM ?? "Artha & Earth <onboarding@resend.dev>";
  const baseUrl = process.env.RESEND_API_URL ?? "https://api.resend.com";
  const text = [
    `Напрямок: ${values.direction}`,
    `Ім'я: ${values.name}`,
    `Контакт: ${values.contact}`,
    "",
    "Запит:",
    values.message,
  ].join("\n");
  const html = `<p><b>Напрямок:</b> ${escapeHtml(values.direction)}<br><b>Ім'я:</b> ${escapeHtml(values.name)}<br><b>Контакт:</b> ${escapeHtml(values.contact)}</p><p><b>Запит:</b></p><p>${escapeHtml(values.message).replace(/\n/g, "<br>")}</p>`;

  try {
    const res = await fetch(`${baseUrl}/emails`, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        subject: oneLine(`Нова заявка: ${values.direction}, ${values.name}`),
        text,
        html,
        ...(looksLikeEmail(values.contact) ? { reply_to: oneLine(values.contact) } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error(`booking: Resend відповів ${res.status}`);
      return { status: "error", message: SEND_ERROR, values };
    }
  } catch (err) {
    console.error("booking: помилка запиту до Resend", err instanceof Error ? err.name : "unknown");
    return { status: "error", message: SEND_ERROR, values };
  }
  return { status: "success" };
}
