import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AboutShort } from "./AboutShort";
import { ApproachShort } from "./ApproachShort";
import { BookingBlock } from "./BookingBlock";
import { ConsultationTypes } from "./ConsultationTypes";
import { validateOnlyAction } from "../forms/demoActions";

const meta = {
  title: "Layouts/Home sections",
  parameters: {
    layout: "fullscreen",
    a11y: { test: "todo" },
    docs: {
      description: {
        component:
          "Блоки 2–5 головної. Два варіанти: **Plain** (як перший екран), **Forest** (лісове фото, силует сосен, спокійніший інтерліньяж) і **Paper** (бежевий фон зі світлою типографікою). Головна чергує тони: Paper і Forest.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const all = (tone: "plain" | "forest" | "paper") => (
  <>
    <ConsultationTypes tone={tone} />
    <AboutShort tone={tone} />
    <ApproachShort tone={tone} />
    <BookingBlock action={validateOnlyAction} />
  </>
);

export const Plain: Story = { render: () => all("plain") };
export const Forest: Story = { render: () => all("forest") };
export const Paper: Story = { render: () => all("paper") };
export const Alternating: Story = {
  render: () => (
    <>
      <ConsultationTypes tone="paper" />
      <AboutShort tone="forest" pines="paper" />
      <ApproachShort tone="paper" />
      <BookingBlock action={validateOnlyAction} />
    </>
  ),
};
export const Services: Story = { render: () => <ConsultationTypes /> };
export const About: Story = { render: () => <AboutShort /> };
export const Approach: Story = { render: () => <ApproachShort /> };
export const Booking: Story = { render: () => <BookingBlock action={validateOnlyAction} /> };
