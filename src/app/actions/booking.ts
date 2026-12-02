"use server";

import { readValues, validateBooking, TRAP_FIELD, type BookingState } from "@/lib/booking";

/**
 * Приймає форму запису: перевіряє поля й повертає результат.
 * Листа поки не надсилає: це буде наступним кроком.
 */
export async function submitBooking(_prev: BookingState, formData: FormData): Promise<BookingState> {
  // Поле-пастка заповнене: це бот. Відповідаємо як на успіх, але нічого не робимо.
  const trap = formData.get(TRAP_FIELD);
  if (typeof trap === "string" && trap !== "") return { status: "success" };

  const values = readValues(formData);
  const errors = validateBooking(values);
  if (Object.keys(errors).length > 0) return { status: "error", errors, values };

  return { status: "success" };
}
