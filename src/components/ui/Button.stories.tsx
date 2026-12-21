import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  args: { children: "Записатися на консультацію", href: "#booking" },
  parameters: {
    docs: {
      description: {
        component:
          "Основна дія, об'ємна, як піктограми (світла кромка зверху, темна знизу, тінь; при натисканні кнопка «вдавлюється»). **solid** (золота заливка) — одна головна дія на екран; **outline** — другорядна (межа з `ink-muted`, ≥ 3:1). " +
          "Зі стрілкою (`withArrow`) підпис центрується між лівим краєм і стрілкою (відступи зліва й до стрілки однакові), стрілка стоїть окремо праворуч. Це посилання (`href`) або кнопка. Не став два solid поруч і не ховай головну дію в outline. " +
          "Стани (Tailwind, без GSAP; усі переходи 200 мс `ease-out`, без різких стрибків): default; hover (заливка світлішає, тінь розростається, кнопка піднімається на 1 px, стрілка зсувається вправо); pressed (кнопка «вдавлюється»: внутрішня тінь, затемнення й стиск `scale-98`); focus з клавіатури (кільце `accent-soft` на бежевому `accent-deep` зʼявляється плавно, стрілка зсувається, як при наведенні); disabled (напівпрозора, без наведення й натискання). При системному «менше руху» кнопка без зсуву й стиску, стани змінюються миттєво.",
      },
    },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { withArrow: true } };
export const Hover: Story = { args: { withArrow: true }, parameters: { pseudo: { hover: true } } };
export const Pressed: Story = { args: { withArrow: true }, parameters: { pseudo: { active: true } } };
export const Focus: Story = { args: { withArrow: true }, parameters: { pseudo: { focusVisible: true } } };
export const Disabled: Story = { args: { withArrow: true, disabled: true } };

export const OutlineDefault: Story = { args: { variant: "outline", children: "Мій підхід" } };
export const OutlineHover: Story = { args: { variant: "outline", children: "Мій підхід" }, parameters: { pseudo: { hover: true } } };
export const OutlinePressed: Story = { args: { variant: "outline", children: "Мій підхід" }, parameters: { pseudo: { active: true } } };
export const OutlineFocus: Story = { args: { variant: "outline", children: "Мій підхід" }, parameters: { pseudo: { focusVisible: true } } };
export const OutlineDisabled: Story = { args: { variant: "outline", children: "Мій підхід", disabled: true } };

export const Small: Story = { args: { variant: "outline", size: "sm", children: "Записатися" } };
export const AsButton: Story = { args: { href: undefined, children: "Надіслати", onClick: () => {} } as never };

const onPaper = [(Story: () => React.JSX.Element) => <div className="bg-paper p-8"><Story /></div>];
export const OnPaper: Story = { args: { onPaper: true, type: "submit", href: undefined, children: "Надіслати заявку", withArrow: true } as never, decorators: onPaper };
export const OnPaperHover: Story = { args: { onPaper: true, href: undefined, children: "Надіслати заявку", withArrow: true } as never, decorators: onPaper, parameters: { pseudo: { hover: true } } };
export const OnPaperPressed: Story = { args: { onPaper: true, href: undefined, children: "Надіслати заявку", withArrow: true } as never, decorators: onPaper, parameters: { pseudo: { active: true } } };
export const OnPaperFocus: Story = { args: { onPaper: true, href: undefined, children: "Надіслати заявку", withArrow: true } as never, decorators: onPaper, parameters: { pseudo: { focusVisible: true } } };
export const OnPaperDisabled: Story = { args: { onPaper: true, href: undefined, children: "Надсилаю…", disabled: true } as never, decorators: onPaper };
