/**
 * Форма запису: поля, тексти й перевірка. Одна й та сама перевірка працює і в серверній функції,
 * і в Storybook. Усі тексти тут: щоб замінити їх на свої, правте лише цей файл.
 */
export const DIRECTIONS = ["Рішення", "Стосунки", "Дім і ритм життя", "Васту", "Прашна"] as const;
export const CONTACT_METHODS = ["Telegram", "WhatsApp", "Instagram", "Електронна пошта"] as const;
export type ContactMethod = (typeof CONTACT_METHODS)[number];

export const FIELDS = [
  "direction",
  "name",
  "contactMethod",
  "contactDetails",
  "birthDate",
  "birthTime",
  "birthPlace",
  "message",
] as const;
export type Field = (typeof FIELDS)[number];

export const MESSAGE_LIMIT = 1000;
export const PLACE_LIMIT = 100;

/** Підказка під полем «Контактні дані» залежить від обраного способу зв'язку. */
export const DETAILS_HINT: Record<ContactMethod | "none", string> = {
  none: "Спершу оберіть спосіб зв'язку",
  Telegram: "Нік у форматі @name або номер телефону",
  WhatsApp: "Номер у форматі +380…",
  Instagram: "Нік у форматі @name",
  "Електронна пошта": "Адреса у форматі name@example.com",
};

export const COPY = {
  summaryTitle: "Виправте помилки у формі",
  directionPlaceholder: "Оберіть напрям",
  methodPlaceholder: "Оберіть",
  messagePlaceholder: "Коротко опишіть вашу ситуацію…",
  messageHint: `До ${MESSAGE_LIMIT} символів`,
  birthDateHint: "Необов'язково",
  birthTimeHint: "Якщо знаєте, вкажіть якомога точніше. Необов'язково",
  birthPlaceHint: "Місто й країна. Необов'язково",
  submit: "Надіслати запит",
  pending: "Надсилаю…",
  success: "Дякую! Ваш запит отримано. Я відповім найближчим часом.",
  again: "Надіслати ще одну заявку",
  sendFailed: "Заявка не надіслалась. Спробуйте ще раз або напишіть мені на пошту.",
  consentNote: "Надсилаючи форму, ви погоджуєтеся на обробку даних виключно для відповіді на ваш запит.",
  errors: {
    directionEmpty: "Оберіть напрям консультації",
    nameEmpty: "Вкажіть ім'я",
    methodEmpty: "Оберіть спосіб зв'язку",
    methodPrashna: "Для «Прашни» оберіть електронну пошту: відповідь надійде на неї",
    detailsEmpty: "Вкажіть контактні дані",
    detailsEmail: "Пошта має бути у форматі name@example.com",
    detailsTelegram: "Вкажіть нік у форматі @name або номер телефону",
    detailsWhatsApp: "Вкажіть номер телефону у форматі +380…",
    detailsInstagram: "Вкажіть нік у форматі @name",
    birthDateInvalid: "Перевірте дату народження",
    birthDateFuture: "Дата народження не може бути в майбутньому",
    birthTimeInvalid: "Перевірте час народження: години й хвилини",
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
const NICK_RE = /^@?[A-Za-z][A-Za-z0-9_]{4,31}$/; // нік Telegram
const IG_RE = /^@?[A-Za-z0-9._]{1,30}$/; // нік Instagram

export const looksLikeEmail = (v: string) => EMAIL_RE.test(v.trim());

/** Номер телефону: 7–15 цифр, дозволені +, пробіли, дужки, дефіси. */
function looksLikePhone(v: string): boolean {
  if (!/^\+?[0-9][0-9 ()-]*$/.test(v)) return false;
  const digits = v.replace(/\D/g, "").length;
  return digits >= 7 && digits <= 15;
}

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

  const method = (CONTACT_METHODS as readonly string[]).includes(v.contactMethod) ? (v.contactMethod as ContactMethod) : null;
  if (!method) e.contactMethod = COPY.errors.methodEmpty;
  else if (v.direction === "Прашна" && method !== "Електронна пошта") e.contactMethod = COPY.errors.methodPrashna;

  if (v.contactDetails === "") e.contactDetails = COPY.errors.detailsEmpty;
  else if (method === "Електронна пошта" && !EMAIL_RE.test(v.contactDetails)) e.contactDetails = COPY.errors.detailsEmail;
  else if (method === "Telegram" && !NICK_RE.test(v.contactDetails) && !looksLikePhone(v.contactDetails)) e.contactDetails = COPY.errors.detailsTelegram;
  else if (method === "WhatsApp" && !looksLikePhone(v.contactDetails)) e.contactDetails = COPY.errors.detailsWhatsApp;
  else if (method === "Instagram" && !IG_RE.test(v.contactDetails)) e.contactDetails = COPY.errors.detailsInstagram;

  // дата, час і місце народження необов'язкові: перевіряємо, лише якщо заповнено
  if (v.birthDate !== "") {
    const dt = parseDate(v.birthDate);
    if (!dt) e.birthDate = COPY.errors.birthDateInvalid;
    else if (dt.getTime() > Date.now()) e.birthDate = COPY.errors.birthDateFuture;
  }
  if (v.birthTime !== "" && !TIME_RE.test(v.birthTime)) e.birthTime = COPY.errors.birthTimeInvalid;
  if (v.birthPlace.length > PLACE_LIMIT) e.birthPlace = COPY.errors.birthPlaceTooLong;

  if (v.message === "") e.message = COPY.errors.messageEmpty;
  else if (v.message.length > MESSAGE_LIMIT) e.message = COPY.errors.messageTooLong;
  return e;
}

/** Серверна дія, яку викликає форма. */
export type BookingAction = (prev: BookingState, data: FormData) => Promise<BookingState>;
