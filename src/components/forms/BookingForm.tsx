"use client";

import { useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { UI } from "@/i18n/ui";
import { useLang } from "@/i18n/LangContext";
import type { Lang } from "@/i18n";
import { Button } from "../ui/Button";
import { ErrorSummary, type ErrorItem } from "../ui/ErrorSummary";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { Textarea } from "../ui/Textarea";
import { COPY_BY_LANG, DIRECTIONS_BY_LANG, FIELDS, INITIAL_STATE, TRAP_FIELD, type BookingAction, type Field } from "@/lib/booking";

type Props = {
  /** Серверна дія. У Storybook підставляється імітація. */
  action: BookingAction;
};

// у кожного поля власний id, зведення помилок посилається на них
const LABELS: Record<Lang, { direction: string; name: string; birthDate: string; birthTime: string; birthPlace: string; message: string; trap: string }> = {
  uk: { direction: "Напрям консультації", name: "Ваше ім'я", birthDate: "Дата народження", birthTime: "Час народження", birthPlace: "Місце народження", message: "Ваш запит", trap: "Не заповнюйте це поле" },
  ru: { direction: "Направление консультации", name: "Ваше имя", birthDate: "Дата рождения", birthTime: "Время рождения", birthPlace: "Место рождения", message: "Ваш запрос", trap: "Не заполняйте это поле" },
};

const ID: Record<Field, string> = {
  direction: "booking-direction",
  name: "booking-name",
  email: "booking-email",
  birthDate: "booking-birth-date",
  birthTime: "booking-birth-time",
  birthPlace: "booking-birth-place",
  message: "booking-message",
};

/**
 * Форма запису на бежевому фоні. Після успіху показується подяка й кнопка «Надіслати ще одну заявку»:
 * вона прибирає подяку й повертає чисту форму (кожен новий «раунд» монтується заново з порожнім станом).
 */
export function BookingForm({ action }: Props) {
  const [round, setRound] = useState(0);
  return <FormRound key={round} action={action} focusFirst={round > 0} onAgain={() => setRound((r) => r + 1)} />;
}

function FormRound({ action, focusFirst, onAgain }: Props & { focusFirst: boolean; onAgain: () => void }) {
  const lang = useLang();
  const COPY = COPY_BY_LANG[lang];
  const DIRECTIONS = DIRECTIONS_BY_LANG[lang];
  const L = LABELS[lang];
  const [state, formAction, pending] = useActionState(action, INITIAL_STATE);
  const summaryRef = useRef<HTMLDivElement>(null);
  const failRef = useRef<HTMLDivElement>(null);
  const sending = useRef(false);

  const errors = state.errors ?? {};
  const values = state.values;
  const items: ErrorItem[] = FIELDS.filter((f) => errors[f]).map((f) => ({ id: ID[f], text: errors[f] as string }));

  // після «ще однієї заявки» курсор стає в перше поле
  useEffect(() => {
    if (focusFirst) document.getElementById(ID.direction)?.focus();
  }, [focusFirst]);

  // перехід зі сторінки «Консультації» (/?direction=…#booking): підставляємо вибраний напрям
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("direction");
    const select = document.getElementById(ID.direction) as HTMLSelectElement | null;
    if (!wanted || !select || select.value !== "" || !(DIRECTIONS as readonly string[]).includes(wanted)) return;
    select.value = wanted;
    select.dispatchEvent(new Event("change", { bubbles: true }));
  }, [DIRECTIONS]);

  // після кожного результату знімаємо блокування повторної відправки; якщо є помилки, фокус на зведення
  useEffect(() => {
    sending.current = false;
    if (items.length > 0) summaryRef.current?.focus();
    else if (state.message) failRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    if (pending || sending.current) {
      e.preventDefault(); // повторне натискання не надсилає форму вдруге
      return;
    }
    sending.current = true;
  }

  return (
    <>
      {/* Контейнер role="status" є на сторінці завжди; текст підставляється після надсилання */}
      <div role="status" aria-live="polite" className={state.status === "success" ? "my-auto flex flex-col items-center py-12 text-center" : undefined}>
        {state.status === "success" && (
          <>
            <p className="font-display text-title font-medium italic text-accent-deep">{COPY.success}</p>
            <Button type="button" variant="outline" onPaper className="mt-8 w-full md:w-auto" onClick={onAgain}>
              {COPY.again}
            </Button>
          </>
        )}
      </div>

      {state.status !== "success" && (
        <form id="contact" action={formAction} onSubmit={onSubmit} noValidate>
          {state.message && items.length === 0 && (
            <div
              ref={failRef}
              tabIndex={-1}
              role="alert"
              className="mb-8 border-l-4 border-danger-on-paper bg-paper-deep p-5 text-body-sm text-danger-on-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-deep scroll-mt-32"
            >
              <span className="sr-only">{UI[lang].errorPrefix}: </span>
              {state.message}
            </div>
          )}
          {items.length > 0 && <ErrorSummary ref={summaryRef} title={COPY.summaryTitle} errors={items} onPaper />}

          <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
            <Select
              id={ID.direction}
              name="direction"
              label={L.direction}
              options={DIRECTIONS}
              placeholder={COPY.directionPlaceholder}
              defaultValue={values?.direction ?? ""}
              error={errors.direction}
              className="md:col-span-2"
              onPaper
            />
            <Input
              id={ID.name}
              name="name"
              label={L.name}
              autoComplete="name"
              defaultValue={values?.name ?? ""}
              error={errors.name}
              onPaper
            />
            <Input
              id={ID.email}
              name="email"
              type="email"
              label="Email"
              autoComplete="email"
              defaultValue={values?.email ?? ""}
              error={errors.email}
              onPaper
            />
            <Input
              id={ID.birthDate}
              name="birthDate"
              type="date"
              label={L.birthDate}
              autoComplete="bday"
              defaultValue={values?.birthDate ?? ""}
              error={errors.birthDate}
              onPaper
            />
            <Input
              id={ID.birthTime}
              name="birthTime"
              type="time"
              label={L.birthTime}
              hint={COPY.birthTimeHint}
              defaultValue={values?.birthTime ?? ""}
              error={errors.birthTime}
              onPaper
            />
            <Input
              id={ID.birthPlace}
              name="birthPlace"
              label={L.birthPlace}
              autoComplete="off"
              hint={COPY.birthPlaceHint}
              defaultValue={values?.birthPlace ?? ""}
              error={errors.birthPlace}
              className="md:col-span-2"
              onPaper
            />
            <Textarea
              id={ID.message}
              name="message"
              label={L.message}
              placeholder={COPY.messagePlaceholder}
              hint={COPY.messageHint}
              defaultValue={values?.message ?? ""}
              error={errors.message}
              className="md:col-span-2"
              onPaper
            />
          </div>

          {/* Поле-пастка для ботів: приховане з екрана й від скрінрідерів, без Tab, без автозаповнення */}
          <input type="hidden" name="lang" value={lang} />
          <div aria-hidden="true" className="sr-only">
            <label>
              {L.trap}
              <input type="text" name={TRAP_FIELD} tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <div className="mt-10 flex flex-col gap-6 md:flex-row md:flex-wrap md:items-center md:justify-between">
            <p className="text-caption font-medium text-ink-on-paper-soft md:max-w-sm md:grow md:basis-60">{COPY.consentNote}</p>
            <Button type="submit" withArrow onPaper disabled={pending} className="w-full md:w-auto">
              {pending ? COPY.pending : COPY.submit}
            </Button>
          </div>
        </form>
      )}
    </>
  );
}
