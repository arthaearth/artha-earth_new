import { readValues, validateBooking, TRAP_FIELD, type BookingState } from "@/lib/booking";

/** Дія для Storybook: лише перевірка полів, лист нікуди не йде (справжня дія лежить у src/app/actions/booking.ts). */
export async function validateOnlyAction(_prev: BookingState, data: FormData): Promise<BookingState> {
  const trap = data.get(TRAP_FIELD);
  if (typeof trap === "string" && trap !== "") return { status: "success" };
  const values = readValues(data);
  const errors = validateBooking(values);
  return Object.keys(errors).length > 0 ? { status: "error", errors, values } : { status: "success" };
}
