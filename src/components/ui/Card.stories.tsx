import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Card } from "./Card";

const meta = {
  title: "Components/Card",
  component: Card,
  args: { title: "Стосунки", children: "Партнерство, сумісність, стосунки з близькими й у роботі." },
  decorators: [(Story) => <div className="w-96"><Story /></div>],
  parameters: {
    docs: {
      description: {
        component:
          "Картка виду консультації: заголовок, необов'язковий рядок `meta` (ціна, формат) і короткий опис. Рамка декоративна, тому колір `line`. " +
          "Картка не інтерактивна, тож станів hover, focus і disabled немає. Не клади в неї кнопки: для дії є Button поруч.",
      },
    },
  },
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithMeta: Story = { args: { title: "Прашна", meta: "25 євро", children: "Відповідь на одне запитання «так» або «ні» електронною поштою." } };
export const OnPaper: Story = {
  args: { onPaper: true },
  decorators: [(Story) => <div className="bg-paper p-8"><Story /></div>],
};
