/**
 * Форма запису: поля, тексти й перевірка. Одна й та сама перевірка працює і в серверній функції,
 * і в Storybook. Усі тексти тут: щоб замінити їх на свої, правте лише цей файл.
 */
export const DIRECTIONS = ["Життєві рішення", "Стосунки", "Дім (Васту)", "Харчування та спосіб життя (Аюрведа)", "Коротке запитання так/ні (Прашна)", "Відповідь із письмовим коментарем (Прашна)"] as const;

export const FIELDS = [
  "direction",
  "name",
  "email",
  "birthDate",
  "birthTime",
  "birthPlace",
  "message",
] as const;
export type Field = (typeof FIELDS)[number];

export const MESSAGE_LIMIT = 1000;
export const PLACE_LIMIT = 100;

export const COPY = {
  summaryTitle: "Виправте помилки у формі",
  directionPlaceholder: "Оберіть напрям",
  messagePlaceholder: "Коротко опишіть вашу ситуацію…",
  messageHint: `До ${MESSAGE_LIMIT} символів`,
  birthTimeHint: "Не знаєте точного часу? Вкажіть орієнтовний",
  birthPlaceHint: "Місто й країна",
  submit: "Надіслати заявку",
  pending: "Надсилаю…",
  success: "Дякую! Вашу заявку отримано. Я відповім найближчим часом.",
  again: "Надіслати ще одну заявку",
  sendFailed: "Заявка не надіслалась. Спробуйте ще раз або напишіть мені на пошту.",
  consentNote: "Надсилаючи форму, ви погоджуєтеся на обробку даних виключно для відповіді на вашу заявку.",
  errors: {
    directionEmpty: "Оберіть напрям консультації",
    nameEmpty: "Вкажіть ім'я",
    emailEmpty: "Вкажіть пошту, на яку надіслати відповідь",
    emailInvalid: "Пошта має бути у форматі name@example.com",
    birthDateEmpty: "Вкажіть дату народження",
    birthDateInvalid: "Перевірте дату народження",
    birthDateFuture: "Дата народження не може бути в майбутньому",
    birthTimeEmpty: "Вкажіть час народження (орієнтовний, якщо точного не знаєте)",
    birthTimeInvalid: "Перевірте час народження: години й хвилини",
    birthPlaceEmpty: "Вкажіть місто й країну народження",
    birthPlaceTooLong: `Місце народження задовге: не більше ${PLACE_LIMIT} символів`,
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

export const looksLikeEmail = (v: string) => EMAIL_RE.test(v.trim());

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
  return Object.fromEntries(FIELDS.map((f) => [f, get(f)])) as BookingValues;
}

/** Повертає порожній об'єкт, якщо все гаразд. */
export function validateBooking(v: BookingValues): BookingErrors {
  const e: BookingErrors = {};
  if (!(DIRECTIONS as readonly string[]).includes(v.direction)) e.direction = COPY.errors.directionEmpty;
  if (v.name === "") e.name = COPY.errors.nameEmpty;

  if (v.email === "") e.email = COPY.errors.emailEmpty;
  else if (!EMAIL_RE.test(v.email)) e.email = COPY.errors.emailInvalid;

  // дата, час і місце народження обов'язкові
  if (v.birthDate === "") e.birthDate = COPY.errors.birthDateEmpty;
  else {
    const dt = parseDate(v.birthDate);
    if (!dt) e.birthDate = COPY.errors.birthDateInvalid;
    else if (dt.getTime() > Date.now()) e.birthDate = COPY.errors.birthDateFuture;
  }
  if (v.birthTime === "") e.birthTime = COPY.errors.birthTimeEmpty;
  else if (!TIME_RE.test(v.birthTime)) e.birthTime = COPY.errors.birthTimeInvalid;
  if (v.birthPlace === "") e.birthPlace = COPY.errors.birthPlaceEmpty;
  else if (v.birthPlace.length > PLACE_LIMIT) e.birthPlace = COPY.errors.birthPlaceTooLong;

  if (v.message === "") e.message = COPY.errors.messageEmpty;
  else if (v.message.length > MESSAGE_LIMIT) e.message = COPY.errors.messageTooLong;
  return e;
}

/** Серверна дія, яку викликає форма. */
export type BookingAction = (prev: BookingState, data: FormData) => Promise<BookingState>;
