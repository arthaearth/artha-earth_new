"use client";

import { useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "../ui/Button";
import { ErrorSummary, type ErrorItem } from "../ui/ErrorSummary";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { Textarea } from "../ui/Textarea";
import { COPY, CONTACT_METHODS, DETAILS_HINT, DIRECTIONS, FIELDS, INITIAL_STATE, TRAP_FIELD, type BookingAction, type ContactMethod, type Field } from "@/lib/booking";

type Props = {
  /** Серверна дія. У Storybook підставляється імітація. */
  action: BookingAction;
};

// у кожного поля власний id, зведення помилок посилається на них
const ID: Record<Field, string> = {
  direction: "booking-direction",
  name: "booking-name",
  contactMethod: "booking-contact-method",
  contactDetails: "booking-contact-details",
  birthDate: "booking-birth-date",
  birthTime: "booking-birth-time",
  birthPlace: "booking-birth-place",
  message: "booking-message",
};

/** Налаштування поля контактних даних залежно від обраного способу зв'язку. */
const DETAILS_INPUT: Record<ContactMethod | "none", { type: "text" | "email" | "tel"; mode: "text" | "email" | "tel"; auto: string; placeholder: string }> = {
  none: { type: "text", mode: "text", auto: "off", placeholder: "" },
  Telegram: { type: "text", mode: "text", auto: "off", placeholder: "@name" },
  WhatsApp: { type: "tel", mode: "tel", auto: "tel", placeholder: "+380…" },
  Instagram: { type: "text", mode: "text", auto: "off", placeholder: "@name" },
  "Електронна пошта": { type: "email", mode: "email", auto: "email", placeholder: "name@example.com" },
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
  const [state, formAction, pending] = useActionState(action, INITIAL_STATE);
  const summaryRef = useRef<HTMLDivElement>(null);
  const failRef = useRef<HTMLDivElement>(null);
  const sending = useRef(false);

  const errors = state.errors ?? {};
  const values = state.values;
  // спосіб зв'язку визначає підказку, тип і автозаповнення поля контактних даних
  const [picked, setPicked] = useState<string | null>(null);
  const chosen = picked ?? values?.contactMethod ?? "";
  const method: ContactMethod | "none" = (CONTACT_METHODS as readonly string[]).includes(chosen) ? (chosen as ContactMethod) : "none";
  const det = DETAILS_INPUT[method];
  const items: ErrorItem[] = FIELDS.filter((f) => errors[f]).map((f) => ({ id: ID[f], text: errors[f] as string }));

  // після «ще однієї заявки» курсор стає в перше поле
  useEffect(() => {
    if (focusFirst) document.getElementById(ID.direction)?.focus();
  }, [focusFirst]);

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
      <div role="status" aria-live="polite">
        {state.status === "success" && (
          <p className="font-display text-title font-medium italic text-accent-deep">{COPY.success}</p>
        )}
      </div>
      {state.status === "success" && (
        <Button type="button" variant="outline" onPaper className="mt-8 w-full md:w-auto" onClick={onAgain}>
          {COPY.again}
        </Button>
      )}

      {state.status !== "success" && (
        <form id="contact" action={formAction} onSubmit={onSubmit} noValidate>
          {state.message && items.length === 0 && (
            <div
              ref={failRef}
              tabIndex={-1}
              role="alert"
              className="mb-8 border-l-4 border-danger-on-paper bg-paper-deep p-5 text-body-sm text-danger-on-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-deep scroll-mt-32"
            >
              <span className="sr-only">Помилка: </span>
              {state.message}
            </div>
          )}
          {items.length > 0 && <ErrorSummary ref={summaryRef} title={COPY.summaryTitle} errors={items} onPaper />}

          <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
            <Select
              id={ID.direction}
              name="direction"
              label="Напрям консультації"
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
              label="Ваше ім'я"
              autoComplete="name"
              defaultValue={values?.name ?? ""}
              error={errors.name}
              onPaper
            />
            <Select
              id={ID.contactMethod}
              name="contactMethod"
              label="Зручний спосіб зв'язку"
              options={CONTACT_METHODS}
              placeholder={COPY.methodPlaceholder}
              defaultValue={values?.contactMethod ?? ""}
              onChange={(e) => setPicked(e.target.value)}
              error={errors.contactMethod}
              onPaper
            />
            <Input
              id={ID.contactDetails}
              name="contactDetails"
              type={det.type}
              inputMode={det.mode}
              autoComplete={det.auto}
              placeholder={det.placeholder}
              label="Контактні дані"
              hint={DETAILS_HINT[method]}
              defaultValue={values?.contactDetails ?? ""}
              error={errors.contactDetails}
              onPaper
            />
            <Input
              id={ID.birthDate}
              name="birthDate"
              type="date"
              label="Дата народження"
              autoComplete="bday"
              hint={COPY.birthDateHint}
              defaultValue={values?.birthDate ?? ""}
              error={errors.birthDate}
              onPaper
            />
            <Input
              id={ID.birthTime}
              name="birthTime"
              type="time"
              label="Час народження"
              hint={COPY.birthTimeHint}
              defaultValue={values?.birthTime ?? ""}
              error={errors.birthTime}
              onPaper
            />
            <Input
              id={ID.birthPlace}
              name="birthPlace"
              label="Місце народження"
              autoComplete="off"
              hint={COPY.birthPlaceHint}
              defaultValue={values?.birthPlace ?? ""}
              error={errors.birthPlace}
              onPaper
            />
            <Textarea
              id={ID.message}
              name="message"
              label="Ваш запит"
              placeholder={COPY.messagePlaceholder}
              hint={COPY.messageHint}
              defaultValue={values?.message ?? ""}
              error={errors.message}
              className="md:col-span-2"
              onPaper
            />
          </div>

          {/* Поле-пастка для ботів: приховане з екрана й від скрінрідерів, без Tab, без автозаповнення */}
          <div aria-hidden="true" className="sr-only">
            <label>
              Не заповнюйте це поле
              <input type="text" name={TRAP_FIELD} tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <div className="mt-10 flex flex-col gap-6 md:flex-row md:flex-wrap md:items-center md:justify-between">
            <p className="text-caption text-ink-on-paper-muted md:max-w-sm md:grow md:basis-60">{COPY.consentNote}</p>
            <Button type="submit" withArrow onPaper disabled={pending} className="w-full md:w-auto">
              {pending ? COPY.pending : COPY.submit}
            </Button>
          </div>
        </form>
      )}
    </>
  );
}
