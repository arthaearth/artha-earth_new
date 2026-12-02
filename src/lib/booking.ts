export const DIRECTIONS = ["Рішення", "Стосунки", "Дім і ритм життя", "Васту", "Прашна"] as const;
export type Direction = (typeof DIRECTIONS)[number];

export const FIELDS = ["direction", "name", "contact", "message", "consent"] as const;
export type Field = (typeof FIELDS)[number];

export type BookingValues = Record<Field, string>;
export type BookingErrors = Partial<Record<Field, string>>;

export type BookingState = {
  status: "idle" | "success" | "error";
  /** Помилки полів. */
  errors?: BookingErrors;
  /** Загальна помилка (не вдалося надіслати). */
  message?: string;
  /** Введені значення, щоб форма не очищалась після помилки. */
  values?: Partial<BookingValues>;
};

export const INITIAL_STATE: BookingState = { status: "idle" };

export const LIMITS = { name: 100, contact: 200, message: 2000 } as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const looksLikeEmail = (v: string) => EMAIL_RE.test(v.trim());

/** Читає поля форми як рядки й обрізає зайві пробіли. */
export function readValues(data: FormData): BookingValues {
  const get = (k: Field) => {
    const v = data.get(k);
    return typeof v === "string" ? v.trim() : "";
  };
  return { direction: get("direction"), name: get("name"), contact: get("contact"), message: get("message"), consent: get("consent") };
}

/** Перевірка однакова в браузері й на сервері. Повертає порожній об'єкт, якщо все гаразд. */
export function validateBooking(v: BookingValues): BookingErrors {
  const e: BookingErrors = {};
  if (!DIRECTIONS.includes(v.direction as Direction)) e.direction = "Оберіть напрямок консультації.";
  if (v.name.length < 2) e.name = "Вкажіть ім'я: мінімум 2 символи.";
  else if (v.name.length > LIMITS.name) e.name = `Ім'я задовге: до ${LIMITS.name} символів.`;

  if (v.contact.length < 3) e.contact = "Вкажіть, як з вами зв'язатися: Telegram, WhatsApp або пошта.";
  else if (v.contact.length > LIMITS.contact) e.contact = `Задовго: до ${LIMITS.contact} символів.`;
  else if (v.contact.includes("@") && !v.contact.startsWith("@") && !looksLikeEmail(v.contact)) e.contact = "Перевірте адресу пошти.";
  else if (v.direction === "Прашна" && !looksLikeEmail(v.contact)) e.contact = "Для «Прашни» потрібна електронна пошта: відповідь надійде на неї.";

  if (v.message.length < 10) e.message = "Опишіть запит хоча б кількома словами (мінімум 10 символів).";
  else if (v.message.length > LIMITS.message) e.message = `Задовго: до ${LIMITS.message} символів.`;

  if (v.consent !== "on") e.consent = "Потрібна згода на обробку даних.";
  return e;
}
