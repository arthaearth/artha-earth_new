import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
import { BookingForm } from "./BookingForm";
import type { BookingState } from "@/lib/booking";

const ok = async (): Promise<BookingState> => ({ status: "success" });
const fail = async (): Promise<BookingState> => ({
  status: "error",
  message: "Не вдалося надіслати заявку. Спробуйте ще раз або напишіть мені в месенджер.",
});
const slow = async (): Promise<BookingState> => {
  await new Promise((r) => setTimeout(r, 60_000));
  return { status: "success" };
};

const meta = {
  title: "Forms/BookingForm",
  component: BookingForm,
  args: { action: ok },
  decorators: [(Story) => <div className="w-[min(100vw-2rem,32rem)] p-4"><Story /></div>],
  parameters: {
    docs: {
      description: {
        component:
          "Форма запису: напрямок, ім'я, контакт, запит і згода. Помилки показуються біля полів і читаються екранним читачем, фокус переходить на перше поле з помилкою. " +
          "Під час відправки форма блокується, після успіху з'являється подяка. Серверна дія на сайті надсилає заявку на пошту; у Storybook підставлена імітація. " +
          "Не прибирай згоду й не додавай поля без потреби: чим коротша форма, тим більше заявок.",
      },
    },
  },
} satisfies Meta<typeof BookingForm>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Errors: Story = {
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", { name: /Надіслати заявку/ }));
    await expect(await c.findByText("Оберіть напрямок консультації.")).toBeInTheDocument();
    await expect(c.getByText("Вкажіть ім'я: мінімум 2 символи.")).toBeInTheDocument();
    await expect(c.getByText("Потрібна згода на обробку даних.")).toBeInTheDocument();
  },
};

export const PrashnaNeedsEmail: Story = {
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.selectOptions(c.getByLabelText("Напрямок"), "Прашна");
    await userEvent.type(c.getByLabelText("Ім'я"), "Олена");
    await userEvent.type(c.getByLabelText("Telegram, WhatsApp або пошта"), "@olena");
    await userEvent.type(c.getByLabelText("Ваш запит"), "Чи варто змінювати роботу цього року?");
    await userEvent.click(c.getByLabelText(/Погоджуюсь/));
    await userEvent.click(c.getByRole("button", { name: /Надіслати заявку/ }));
    await expect(await c.findByText(/Для «Прашни» потрібна електронна пошта/)).toBeInTheDocument();
  },
};

export const Success: Story = {
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.selectOptions(c.getByLabelText("Напрямок"), "Стосунки");
    await userEvent.type(c.getByLabelText("Ім'я"), "Олена");
    await userEvent.type(c.getByLabelText("Telegram, WhatsApp або пошта"), "olena@example.com");
    await userEvent.type(c.getByLabelText("Ваш запит"), "Хочу зрозуміти сумісність у стосунках.");
    await userEvent.click(c.getByLabelText(/Погоджуюсь/));
    await userEvent.click(c.getByRole("button", { name: /Надіслати заявку/ }));
    await expect(await c.findByText("Дякую, заявку отримано")).toBeInTheDocument();
  },
};

export const ServerError: Story = {
  args: { action: fail },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.selectOptions(c.getByLabelText("Напрямок"), "Васту");
    await userEvent.type(c.getByLabelText("Ім'я"), "Олена");
    await userEvent.type(c.getByLabelText("Telegram, WhatsApp або пошта"), "olena@example.com");
    await userEvent.type(c.getByLabelText("Ваш запит"), "Розбір квартири за планом.");
    await userEvent.click(c.getByLabelText(/Погоджуюсь/));
    await userEvent.click(c.getByRole("button", { name: /Надіслати заявку/ }));
    await expect(await c.findByRole("alert")).toHaveTextContent("Не вдалося надіслати заявку");
  },
};

export const Pending: Story = {
  args: { action: slow },
  parameters: { a11y: { test: "todo" } },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.selectOptions(c.getByLabelText("Напрямок"), "Рішення");
    await userEvent.type(c.getByLabelText("Ім'я"), "Олена");
    await userEvent.type(c.getByLabelText("Telegram, WhatsApp або пошта"), "olena@example.com");
    await userEvent.type(c.getByLabelText("Ваш запит"), "Вибір часу для переїзду.");
    await userEvent.click(c.getByLabelText(/Погоджуюсь/));
    await userEvent.click(c.getByRole("button", { name: /Надіслати заявку/ }));
    await expect(await c.findByRole("button", { name: /Надсилаю/ })).toBeDisabled();
  },
};
