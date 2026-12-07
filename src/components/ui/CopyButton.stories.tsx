import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CopyButton } from "./CopyButton";

const meta = {
  title: "Components/CopyButton",
  component: CopyButton,
  args: { text: "name@example.com", label: "Скопіювати пошту", copiedLabel: "Скопійовано" },
  parameters: {
    docs: {
      description: {
        component:
          "Копіювання в буфер обміну: кнопка-посилання без рамки поруч із поштою на сторінці «Контакти» (золотий підкреслений текст, поле натискання 44 px). Стани: default, hover, focus-visible, disabled. " +
          "Після натискання підпис на дві секунди змінюється на `copiedLabel`, а скрінрідер чує його через `role=\"status\"`. `onPaper` — для бежевого фону.",
      },
    },
  },
} satisfies Meta<typeof CopyButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Hover: Story = { parameters: { pseudo: { hover: true } } };
export const Focus: Story = { parameters: { pseudo: { focusVisible: true } } };
export const Disabled: Story = { args: { disabled: true } };
export const OnPaper: Story = {
  args: { onPaper: true },
  decorators: [(Story) => <div className="bg-paper p-6"><Story /></div>],
};
