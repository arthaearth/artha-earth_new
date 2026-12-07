import type { BookingAction } from "@/lib/booking";
import { BookingForm } from "../forms/BookingForm";
import { SectionEdge } from "../decor/SectionEdge";
import { Section } from "./Section";
import { Divider } from "../ui/Divider";
import { Text } from "../ui/Text";

const PRICES = [
  { name: "Життєві рішення · Стосунки", price: "100 €", note: "Онлайн · 60–90 хвилин" },
  { name: "Дім (Васту)", price: "150 €", note: "Онлайн за планом дому чи квартири" },
  { name: "Харчування та спосіб життя (Аюрведа)", price: "50 €", note: "Онлайн · 60–90 хвилин" },
  { name: "Прашна · так/ні", price: "25 €", note: "Відповідь «так» або «ні» протягом 6 годин" },
  { name: "Прашна · з коментарем", price: "40 €", note: "Відповідь із коментарем протягом 24 годин" },
];

/** Блок 5 головної: «Записатися на консультацію». Бежевий фон, зліва заголовок і текст, справа форма. Контакти окремим блоком нижче. */
export function BookingBlock({ action }: { action: BookingAction }) {
  return (
    <Section
      id="booking"
      tone="paper"
      className="min-h-view pb-14 pt-10 md:pb-26 md:pt-16 lg:pb-26 lg:pt-16" edge={<SectionEdge to="canvas" />}
      fog
      split
      eyebrow="Записатися на консультацію"
      title="Почнімо з вашого запиту"
      intro={
        <div className="relative">
          {/* локальний туман: ялина за цим текстом розчиняється в дымці */}
          <div aria-hidden="true" className="absolute -inset-x-20 -inset-y-14 -z-10 hidden bg-radial from-paper/90 via-paper/60 via-35% to-paper/0 to-70% lg:block" />
          <Text variant="lead" onPaper className="max-w-lead">
            Розкажіть, що вас хвилює або в чому ви прагнете знайти ясність.
          </Text>
          <Divider className="my-8 max-w-lead" />
          <dl className="grid max-w-lead grid-cols-2 gap-x-8 gap-y-6">
            {PRICES.map((p) => (
              <div key={p.name}>
                <dt className="text-caption font-medium uppercase text-accent-deep text-etched">{p.name}</dt>
                <dd className="mt-1 font-display text-title text-ink-on-paper text-etched">{p.price}</dd>
                <dd className="text-body-sm font-medium text-ink-on-paper text-etched">{p.note}</dd>
              </div>
            ))}
          </dl>
          <Divider className="my-8 max-w-lead" />
          <Text variant="quote" onPaper className="max-w-lead">«Кожне питання і відповідь приходять у свій час»</Text>
        </div>
      }
    >
      <BookingForm action={action} />
    </Section>
  );
}
