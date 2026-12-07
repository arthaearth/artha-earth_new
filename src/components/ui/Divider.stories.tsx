import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Divider } from "./Divider";

const meta = {
  title: "Components/Divider",
  component: Divider,
  decorators: [(Story) => <div className="w-96"><Story /></div>],
  parameters: {
    docs: {
      description: {
        component:
          "Декоративна золота лінія з токена `line` (60%), без анімації, розпливається з обох країв. З `onPaper` темніше золото (`line-deep`) для бежевого. Довжину задає секція (`max-w-*`): під заголовком секції `max-w-56`, під заголовком картки `max-w-20`. Не інтерактивна, тож станів немає, і для екранних читачів прихована. " +
          "Не використовуй як межу поля чи кнопки: там `ink-muted`.",
      },
    },
  },
} satisfies Meta<typeof Divider>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export const OnPaper: StoryObj<typeof meta> = {
  args: { onPaper: true },
  decorators: [(Story) => <div className="bg-paper p-6"><Story /></div>],
};
export const Short: StoryObj<typeof meta> = { args: { className: "max-w-20" } };
