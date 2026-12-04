import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Select } from "./Select";

const meta = {
  title: "Components/Select",
  component: Select,
  args: { label: "Напрямок", options: ["Життєві рішення", "Стосунки", "Дім (Васту)", "Аюрведа — харчування та спосіб життя", "Коротке запитання так/ні (Прашна)", "Відповідь із письмовим коментарем (Прашна)"], placeholder: "Оберіть напрямок консультації" },
  decorators: [(Story) => <div className="w-80"><Story /></div>],
  parameters: {
    docs: {
      description: {
        component:
          "Вибір напрямку консультації. Це звичайний `select`: зручний на телефоні й з клавіатури. Межа — `ink-muted` (≥ 3:1), при помилці `danger`. " +
          "Завжди з видимою міткою. Не став для двох варіантів: для них краще дві кнопки.",
      },
    },
  },
} satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Hover: Story = { parameters: { pseudo: { hover: true } } };
export const Focus: Story = { parameters: { pseudo: { focusVisible: true } } };
export const Disabled: Story = { args: { disabled: true } };
export const WithError: Story = { args: { error: "Оберіть напрямок консультації." } };
