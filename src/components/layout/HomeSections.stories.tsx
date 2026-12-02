import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AboutShort } from "./AboutShort";
import { ApproachShort } from "./ApproachShort";
import { BookingBlock } from "./BookingBlock";
import { ConsultationTypes } from "./ConsultationTypes";

const meta = {
  title: "Layouts/Home sections",
  parameters: {
    layout: "fullscreen",
    a11y: { test: "todo" },
    docs: {
      description: {
        component:
          "Блоки 2–5 головної. Два варіанти: **Plain** (приклади першого екрана: курсивні заголовки, золоті лінії) і **Forest** (лісове фото, силует сосен, спокійніший інтерліньяж).",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const all = (tone: "plain" | "forest") => (
  <>
    <ConsultationTypes tone={tone} />
    <AboutShort tone={tone} />
    <ApproachShort tone={tone} />
    <BookingBlock tone={tone} />
  </>
);

export const Plain: Story = { render: () => all("plain") };
export const Forest: Story = { render: () => all("forest") };
export const Services: Story = { render: () => <ConsultationTypes /> };
export const About: Story = { render: () => <AboutShort /> };
export const Approach: Story = { render: () => <ApproachShort /> };
export const Booking: Story = { render: () => <BookingBlock /> };
