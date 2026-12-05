import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ContactLink } from "./ContactLink";

const meta = {
  title: "Components/ContactLink",
  component: ContactLink,
  args: { label: "Telegram", href: "#contacts", primary: true },
  parameters: {
    docs: {
      description: {
        component:
          "Посилання на канал зв'язку: Telegram, WhatsApp, Instagram, пошта. `primary` для основних каналів. " +
          "Без `href` це заглушка (disabled): посилання ще не додано. Об'ємна темна заливка, як у контурної кнопки й піктограм (`button-dark`, тінь `shadow-button-dark`). Межа — `ink-muted` (≥ 3:1), як у кнопки без заливки. Проп `icon` дає ніжний вигляд без рамки: іконка й підпис (для приміток поруч із формою на бежевому фоні).",
      },
    },
  },
} satisfies Meta<typeof ContactLink>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Hover: Story = { parameters: { pseudo: { hover: true } } };
export const Focus: Story = { parameters: { pseudo: { focusVisible: true } } };
export const Disabled: Story = { args: { href: undefined } };
export const Secondary: Story = { args: { label: "Instagram", primary: false } };

const onPaper = [(Story: () => React.ReactElement) => <div className="bg-paper p-8"><Story /></div>];
export const SoftIcon: Story = { args: { icon: "telegram", primary: false }, decorators: onPaper };
export const SoftIconHover: Story = { args: { icon: "whatsapp", label: "WhatsApp" }, decorators: onPaper, parameters: { pseudo: { hover: true } } };
export const SoftIconFocus: Story = { args: { icon: "telegram" }, decorators: onPaper, parameters: { pseudo: { focusVisible: true } } };
export const SoftIconDisabled: Story = { args: { icon: "whatsapp", label: "WhatsApp", href: undefined }, decorators: onPaper };
