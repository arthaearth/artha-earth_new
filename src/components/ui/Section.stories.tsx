import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Section } from "./Section";
import { Text } from "./Text";

const meta = {
  title: "Components/Section",
  component: Section,
  args: {
    id: "demo",
    eyebrow: "Консультації",
    title: "Жити в йозі",
    children: <Text variant="lead">Короткий вступ до блоку, який відкриває вміст секції.</Text>,
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Блок сторінки: eyebrow, заголовок h2 і вміст з бічними полями (`gutter`) та вертикальним відступом (`section`). `id` стає якорем для меню. " +
          "Статичний, станів немає. Не вкладай секцію в секцію: заголовки мають бути одного рівня.",
      },
    },
  },
} satisfies Meta<typeof Section>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
