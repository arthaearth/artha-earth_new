/**
 * Форма запису: поля, тексти й перевірка. Одна й та сама перевірка працює і в серверній функції,
 * і в Storybook. Усі тексти тут: щоб замінити їх на свої, правте лише цей файл.
 */
export const FIELDS = ["name", "email", "message"] as const;
export type Field = (typeof FIELDS)[number];

export const MESSAGE_LIMIT = 1000;

export const COPY = {
  summaryTitle: "Виправте помилки у формі",
  messageHint: `До ${MESSAGE_LIMIT} символів`,
  submit: "Надіслати запит",
  pending: "Надсилаю…",
  success: "Дякую! Ваш запит отримано. Я відповім найближчим часом.",
  consentNote: "Надсилаючи форму, ви погоджуєтеся на обробку даних виключно для відповіді на ваш запит.",
  errors: {
    nameEmpty: "Вкажіть ім'я",
    emailEmpty: "Вкажіть електронну пошту",
    emailInvalid: "Пошта має бути у форматі name@example.com",
    messageEmpty: "Напишіть кілька слів про ваш запит",
    messageTooLong: `Повідомлення задовге: не більше ${MESSAGE_LIMIT} символів`,
  },
} as const;

export type BookingValues = Record<Field, string>;
export type BookingErrors = Partial<Record<Field, string>>;

export type BookingState = {
  status: "idle" | "error" | "success";
  /** Помилки полів: той самий текст показується у зведенні й біля поля. */
  errors?: BookingErrors;
  /** Введені значення: React 19 очищає поля після action, тому повертаємо їх і підставляємо через defaultValue. */
  values?: BookingValues;
};

export const INITIAL_STATE: BookingState = { status: "idle" };

/** Назва honeypot-поля нейтральна: браузер не підставить у неї дані автозаповненням. */
export const TRAP_FIELD = "trap_q7x";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Читає поля форми як рядки. Пробіли на початку й у кінці прибираються. */
export function readValues(data: FormData): BookingValues {
  const get = (k: Field) => {
    const v = data.get(k);
    return typeof v === "string" ? v.trim() : "";
  };
  return { name: get("name"), email: get("email"), message: get("message") };
}

/** Повертає порожній об'єкт, якщо все гаразд. */
export function validateBooking(v: BookingValues): BookingErrors {
  const e: BookingErrors = {};
  if (v.name === "") e.name = COPY.errors.nameEmpty;
  if (v.email === "") e.email = COPY.errors.emailEmpty;
  else if (!EMAIL_RE.test(v.email)) e.email = COPY.errors.emailInvalid;
  if (v.message === "") e.message = COPY.errors.messageEmpty;
  else if (v.message.length > MESSAGE_LIMIT) e.message = COPY.errors.messageTooLong;
  return e;
}
