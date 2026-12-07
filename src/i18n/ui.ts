import type { Lang } from "./index";

/** Тексти компонентів системи, які мають вбудовані підписи для скрінрідерів і кнопок. */
export const UI: Record<Lang, { errorPrefix: string; menuOpen: string; menuClose: string; langGroup: string; selectPlaceholder: string }> = {
  uk: { errorPrefix: "Помилка", menuOpen: "Відкрити меню", menuClose: "Закрити меню", langGroup: "Мова", selectPlaceholder: "Оберіть" },
  ru: { errorPrefix: "Ошибка", menuOpen: "Открыть меню", menuClose: "Закрыть меню", langGroup: "Язык", selectPlaceholder: "Выберите" },
};
