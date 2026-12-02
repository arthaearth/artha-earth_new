import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Textarea } from "./Textarea";

const meta = {
  title: "Components/Textarea",
  component: Textarea,
  args: { label: "Ваш запит", placeholder: "Опишіть, з чим ви приходите" },
  decorators: [(Story) => <div className="w-96"><Story /></div>],
  parameters: {
    docs: {
      description: {
        component:
          "Багаторядкове поле для опису запиту. Межа `ink-muted`, при помилці `danger`. Висоту можна змінювати. Не використовуй для коротких відповідей: для них Input.",
      },
    },
  },
} satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Hover: Story = { parameters: { pseudo: { hover: true } } };
export const Focus: Story = { parameters: { pseudo: { focusVisible: true } } };
export const Disabled: Story = { args: { disabled: true } };
export const WithError: Story = { args: { error: "Опишіть запит хоча б кількома словами (мінімум 10 символів)." } };
