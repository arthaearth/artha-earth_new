import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Text } from "./Text";

const meta = {
  title: "Components/Text",
  component: Text,
  decorators: [(Story) => <div className="max-w-xl"><Story /></div>],
  parameters: {
    docs: {
      description: {
        component:
          "Типографіка першого екрана: eyebrow, display, heading, title, lead, body, quote, caption. Текст статичний, тому станів hover/focus/disabled немає. " +
          "Display — Cormorant Garamond курсивом, решта — Manrope. Один display (h1) на сторінку; зміни тег через `as`, а не розмір. " +
          "На темному фоні display, heading і title об'ємні (`heading-emboss`: золотистий градієнт, грань, тінь, сяйво); з `onPaper` на бежевому вони теж об'ємні (`heading-letterpress`: темний градієнт, світла грань знизу, мʼяка тінь), а решта тексту має світлу грань `text-etched`.",
      },
    },
  },
} satisfies Meta<typeof Text>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Eyebrow: Story = { args: { variant: "eyebrow", children: "Давні ведичні знання для сучасного життя" } };
export const Display: Story = { args: { variant: "display", children: "«Сила в спокої»" } };
export const Heading: Story = { args: { variant: "heading", children: "Жити в йозі" } };
export const Title: Story = { args: { variant: "title", children: "Стосунки" } };
export const Lead: Story = { args: { variant: "lead", children: "Зрозумійте причини життєвих обставин. Відкрийте власні ресурси." } };
export const Body: Story = { args: { variant: "body", children: "Індивідуальні консультації з Астрології, ведичної нумерології, Васту та Аюрведи." } };
export const Quote: Story = { args: { variant: "quote", children: "Не просто практикувати йогу. Жити в йозі. Бути світлом для себе і інших." } };
export const Caption: Story = { args: { variant: "caption", children: "Понад 15 років вивчення ведичних наук" } };
