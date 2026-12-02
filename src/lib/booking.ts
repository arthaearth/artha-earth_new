/**
 * Форма запису: поля, тексти й перевірка. Одна й та сама перевірка працює і в серверній функції,
 * і в Storybook. Усі тексти тут: щоб замінити їх на свої, правте лише цей файл.
 */
export const FIELDS = ["name", "email", "birthDate", "birthTime", "message"] as const;
export type Field = (typeof FIELDS)[number];

export const MESSAGE_LIMIT = 1000;

export const COPY = {
  summaryTitle: "Виправте помилки у формі",
  messageHint: `До ${MESSAGE_LIMIT} символів`,
  birthDateHint: "Необов'язково",
  birthTimeHint: "Якщо є: вкажіть якомога точніше. Необов'язково",
  submit: "Надіслати запит",
  pending: "Надсилаю…",
  success: "Дякую! Ваш запит отримано. Я відповім найближчим часом.",
  again: "Надіслати ще одну заявку",
  sendFailed: "Заявка не надіслалась. Спробуйте ще раз або напишіть мені на пошту.",
  consentNote: "Надсилаючи форму, ви погоджуєтеся на обробку даних виключно для відповіді на ваш запит.",
  errors: {
    nameEmpty: "Вкажіть ім'я",
    emailEmpty: "Вкажіть електронну пошту",
    emailInvalid: "Пошта має бути у форматі name@example.com",
    birthDateInvalid: "Перевірте дату народження",
    birthDateFuture: "Дата народження не може бути в майбутньому",
    birthTimeInvalid: "Перевірте час народження: години й хвилини",
    messageEmpty: "Напишіть кілька слів про ваш запит",
    messageTooLong: `Повідомлення задовге: не більше ${MESSAGE_LIMIT} символів`,
  },
} as const;

export type BookingValues = Record<Field, string>;
export type BookingErrors = Partial<Record<Field, string>>;

export type BookingState = {
  status: "idle" | "error" | "success";
  /** Загальне повідомлення про збій (лист не надіслано). Показується над формою. */
  message?: string;
  /** Помилки полів: той самий текст показується у зведенні й біля поля. */
  errors?: BookingErrors;
  /** Введені значення: React 19 очищає поля після action, тому повертаємо їх і підставляємо через defaultValue. */
  values?: BookingValues;
};

export const INITIAL_STATE: BookingState = { status: "idle" };

/** Назва honeypot-поля нейтральна: браузер не підставить у неї дані автозаповненням. */
export const TRAP_FIELD = "trap_q7x";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/;

/** Справжня календарна дата не раніше 1900 року (2023-02-30 не проходить). */
function parseDate(v: string): Date | null {
  const m = DATE_RE.exec(v);
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return y >= 1900 && dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d ? dt : null;
}

/** Читає поля форми як рядки. Пробіли на початку й у кінці прибираються. */
export function readValues(data: FormData): BookingValues {
  const get = (k: Field) => {
    const v = data.get(k);
    return typeof v === "string" ? v.trim() : "";
  };
  return { name: get("name"), email: get("email"), birthDate: get("birthDate"), birthTime: get("birthTime"), message: get("message") };
}

/** Повертає порожній об'єкт, якщо все гаразд. */
export function validateBooking(v: BookingValues): BookingErrors {
  const e: BookingErrors = {};
  if (v.name === "") e.name = COPY.errors.nameEmpty;
  if (v.email === "") e.email = COPY.errors.emailEmpty;
  else if (!EMAIL_RE.test(v.email)) e.email = COPY.errors.emailInvalid;
  // дата й час народження необов'язкові: перевіряємо, лише якщо заповнено
  if (v.birthDate !== "") {
    const dt = parseDate(v.birthDate);
    if (!dt) e.birthDate = COPY.errors.birthDateInvalid;
    else if (dt.getTime() > Date.now()) e.birthDate = COPY.errors.birthDateFuture;
  }
  if (v.birthTime !== "" && !TIME_RE.test(v.birthTime)) e.birthTime = COPY.errors.birthTimeInvalid;
  if (v.message === "") e.message = COPY.errors.messageEmpty;
  else if (v.message.length > MESSAGE_LIMIT) e.message = COPY.errors.messageTooLong;
  return e;
}

/** Серверна дія, яку викликає форма. */
export type BookingAction = (prev: BookingState, data: FormData) => Promise<BookingState>;
