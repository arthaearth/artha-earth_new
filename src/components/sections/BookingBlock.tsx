import type { BookingAction } from "@/lib/booking";
import { BookingForm } from "../forms/BookingForm";
import { Section } from "./Section";
import { ContactLink } from "../ui/ContactLink";
import { Divider } from "../ui/Divider";
import { Text } from "../ui/Text";

/** Блок 5 головної: «Записатися на консультацію». Бежевий фон, зліва заголовок і текст, справа форма. Контакти будуть окремим блоком. */
export function BookingBlock({ action }: { action: BookingAction }) {
  return (
    <Section
      id="contacts"
      tone="paper"
      fog
      split
      eyebrow="Записатися на консультацію"
      title="Почнімо з вашого запиту."
      intro={
        <div className="relative">
          {/* локальний туман: ялина за цим текстом розчиняється в дымці */}
          <div aria-hidden="true" className="absolute -inset-x-20 -inset-y-14 -z-10 hidden bg-radial from-paper/90 via-paper/60 via-35% to-paper/0 to-70% lg:block" />
          <Text variant="lead" onPaper className="max-w-lead">
            Розкажіть, що вас хвилює або в чому ви прагнете знайти ясність.
          </Text>
          <Divider className="my-8 max-w-lead" />
          <dl className="grid max-w-lead gap-6">
            <div>
              <dt className="text-caption font-medium uppercase text-accent-deep">Індивідуальна консультація</dt>
              <dd className="mt-1 font-display text-title text-ink-on-paper">100 €</dd>
              <dd className="text-body-sm text-ink-on-paper-soft">Онлайн · 60–90 хвилин</dd>
            </div>
            <div>
              <dt className="text-caption font-medium uppercase text-accent-deep">Прашна</dt>
              <dd className="mt-1 font-display text-title text-ink-on-paper">25 €</dd>
              <dd className="text-body-sm text-ink-on-paper-soft">Одне конкретне запитання (відповідь так/ні)</dd>
            </div>
          </dl>
          <Divider className="my-8 max-w-lead" />
          <p className="text-body-sm text-ink-on-paper-soft">Зручніше написати особисто?</p>
          <div className="mt-2 flex flex-wrap gap-x-8">
            <ContactLink label="Telegram" icon="telegram" href="https://t.me/+380504211569" target="_blank" rel="noopener noreferrer" />
            <ContactLink label="WhatsApp" icon="whatsapp" href="https://wa.me/380504211569" target="_blank" rel="noopener noreferrer" />
          </div>
          <p className="mt-2 text-body-sm text-ink-on-paper-soft">
            Телефон:{" "}
            <a href="tel:+380504211569" className="text-ink-on-paper underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-deep">
              +38 050 421 15 69
            </a>
          </p>
        </div>
      }
    >
      <BookingForm action={action} />
    </Section>
  );
}
