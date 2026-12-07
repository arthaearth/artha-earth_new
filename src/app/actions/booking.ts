"use server";

import { Resend } from "resend";
import { isLang, type Lang } from "@/i18n";
import { COPY_BY_LANG, readValues, validateBooking, TRAP_FIELD, type BookingState } from "@/lib/booking";

/** Прибирає переноси рядків: захист від підміни заголовків листа. */
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");

/**
 * Приймає форму заявки: перевіряє поля й пастку для ботів, потім надсилає лист власниці через Resend.
 * Ключ бере зі змінної RESEND_API_KEY (.env.local і Vercel), адресу отримувача зі змінної CONTACT_EMAIL.
 * Жодне значення не записане в коді. Будь-який збій обробляється однаково: успіх не показується,
 * форма лишається з усім введеним, а помилка виводиться в console.error на сервері (без ключа).
 */
export async function submitBooking(_prev: BookingState, formData: FormData): Promise<BookingState> {
  // Поле-пастка заповнене: це бот. Відповідаємо як на успіх, але нічого не робимо.
  const trap = formData.get(TRAP_FIELD);
  if (typeof trap === "string" && trap !== "") return { status: "success" };

  const rawLang = formData.get("lang");
  const lang: Lang = typeof rawLang === "string" && isLang(rawLang) ? rawLang : "uk";
  const COPY = COPY_BY_LANG[lang];
  const values = readValues(formData);
  const errors = validateBooking(values, lang);
  if (Object.keys(errors).length > 0) return { status: "error", errors, values };

  const failed: BookingState = { status: "error", message: COPY.sendFailed, values };

  try {
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_EMAIL;
    if (!apiKey) {
      console.error("booking: змінну RESEND_API_KEY не задано");
      return failed;
    }
    if (!to) {
      console.error("booking: змінну CONTACT_EMAIL не задано");
      return failed;
    }

    const lines = [
      `Мова сайту: ${lang === "ru" ? "російська" : "українська"}`,
      `Напрям: ${values.direction}`,
      `Ім'я: ${values.name}`,
      `Пошта: ${values.email}`,
    ];
    lines.push(`Дата народження: ${values.birthDate}`);
    lines.push(`Час народження: ${values.birthTime}`);
    lines.push(`Місце народження: ${values.birthPlace}`);
    lines.push("", "Повідомлення:", values.message);
    // клієнт створюється тут, усередині функції, а не на рівні файлу
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "Artha & Earth <onboarding@resend.dev>",
      to,
      replyTo: oneLine(values.email),
      subject: oneLine(`Заявка з сайту від ${values.name}`),
      text: lines.join("\n"),
    });
    if (error) {
      console.error(`booking: Resend повернув помилку: ${error.name}: ${error.message}`);
      return failed;
    }
  } catch (err) {
    console.error("booking: виняток під час надсилання:", err instanceof Error ? `${err.name}: ${err.message}` : "невідома помилка");
    return failed;
  }

  return { status: "success" };
}
