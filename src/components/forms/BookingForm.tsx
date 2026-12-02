"use client";

import { useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "../ui/Button";
import { Checkbox } from "../ui/Checkbox";
import { FieldError } from "../ui/FieldError";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { Text } from "../ui/Text";
import { Textarea } from "../ui/Textarea";
import {
  DIRECTIONS,
  INITIAL_STATE,
  LIMITS,
  readValues,
  validateBooking,
  type BookingErrors,
  type BookingState,
} from "@/lib/booking";

type Props = {
  /** Серверна дія відправки. У Storybook підставляється імітація. */
  action: (prev: BookingState, data: FormData) => Promise<BookingState>;
  className?: string;
};

/** Форма запису: показує помилки біля полів, блокується під час відправки, після успіху дякує. */
export function BookingForm({ action, className }: Props) {
  const [state, formAction, pending] = useActionState(action, INITIAL_STATE);
  const [clientErrors, setClientErrors] = useState<BookingErrors | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // помилки з сервера мають пріоритет, поки користувач не почав виправляти
  const errors = clientErrors ?? state.errors ?? {};
  const values = state.values ?? {};

  // фокус на перше поле з помилкою
  useEffect(() => {
    if (Object.keys(errors).length === 0) return;
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [clientErrors, state.errors]); // eslint-disable-line react-hooks/exhaustive-deps

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    const found = validateBooking(readValues(new FormData(e.currentTarget)));
    if (Object.keys(found).length > 0) {
      e.preventDefault();
      setClientErrors(found);
    } else {
      setClientErrors(null);
    }
  }

  if (state.status === "success") {
    return (
      <div role="status" className={["flex flex-col gap-3 rounded-card border border-line/60 bg-canvas-deep/60 p-6 sm:p-8", className].filter(Boolean).join(" ")}>
        <Text variant="title">Дякую, заявку отримано</Text>
        <Text variant="body" className="text-ink-soft">
          Я особисто зв&rsquo;яжуся з вами, щоб узгодити деталі консультації.
        </Text>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={onSubmit}
      noValidate
      aria-describedby={state.message ? "booking-error" : undefined}
      className={["flex flex-col gap-6", className].filter(Boolean).join(" ")}
    >
      <fieldset disabled={pending} className="flex flex-col gap-6 disabled:opacity-80">
        <Select name="direction" label="Напрямок" options={DIRECTIONS} placeholder="Оберіть напрямок консультації" defaultValue={values.direction ?? ""} error={errors.direction} />
        <Input name="name" label="Ім'я" autoComplete="name" maxLength={LIMITS.name} defaultValue={values.name ?? ""} error={errors.name} />
        <Input
          name="contact"
          label="Telegram, WhatsApp або пошта"
          autoComplete="off"
          maxLength={LIMITS.contact}
          defaultValue={values.contact ?? ""}
          error={errors.contact}
          hint="Так я зв'яжуся з вами після запису."
        />
        <Textarea name="message" label="Ваш запит" maxLength={LIMITS.message} defaultValue={values.message ?? ""} error={errors.message} />
        {/* приманка для ботів: людина це поле не бачить */}
        <div aria-hidden="true" className="sr-only">
          <label>
            Не заповнюйте
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <Checkbox name="consent" defaultChecked={values.consent === "on"} error={errors.consent}>
          Погоджуюсь на обробку моїх даних для зв&rsquo;язку щодо консультації.
        </Checkbox>
      </fieldset>

      {state.message && (
        <div id="booking-error" role="alert">
          <FieldError>{state.message}</FieldError>
        </div>
      )}

      <Button type="submit" withArrow disabled={pending} className="self-start max-sm:w-full">
        {pending ? "Надсилаю…" : "Надіслати заявку"}
      </Button>
    </form>
  );
}
