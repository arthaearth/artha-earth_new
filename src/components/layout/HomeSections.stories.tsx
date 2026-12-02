import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AboutShort } from "./AboutShort";
import { ApproachShort } from "./ApproachShort";
import { BookingBlock } from "./BookingBlock";
import { ConsultationTypes } from "./ConsultationTypes";

const meta = {
  title: "Layouts/Home sections",
  parameters: { layout: "fullscreen", docs: { description: { component: "Блоки 2–5 головної: види консультацій, про мене, підхід, запис." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Services: Story = { render: () => <ConsultationTypes /> };
export const About: Story = { render: () => <AboutShort /> };
export const Approach: Story = { render: () => <ApproachShort /> };
export const Booking: Story = { render: () => <BookingBlock /> };
