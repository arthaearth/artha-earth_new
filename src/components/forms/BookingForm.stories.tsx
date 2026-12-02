import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fireEvent, userEvent, within } from "storybook/test";
import { BookingForm } from "./BookingForm";
import { validateOnlyAction } from "./demoActions";
import { COPY, MESSAGE_LIMIT, type BookingState } from "@/lib/booking";

const slow = async (): Promise<BookingState> => {
  await new Promise((r) => setTimeout(r, 60_000));
  return { status: "success" };
};

const meta = {
  title: "Forms/BookingForm",
  component: BookingForm,
  // у Storybook лист нікуди не йде: підставлена дія лише перевіряє поля (справжня лежить у src/app/actions/booking.ts)
  args: { action: validateOnlyAction },
  decorators: [(Story) => <div className="w-full max-w-xl bg-paper p-8"><Story /></div>],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Форма запису на бежевому фоні: ім'я, пошта, повідомлення (до 1000 символів). Помилки з'являються після натискання кнопки, а не під час друку. " +
          "Над формою зведення помилок (кожна помилка — посилання на своє поле), на нього переходить фокус; біля поля той самий текст, `aria-invalid` і `aria-describedby`. " +
          "Введене не стирається. Поле-пастка для ботів приховане від людей і скрінрідерів. На сайті серверна дія надсилає лист через Resend, а при збої показує повідомлення над формою й лишає введене. У Storybook лист не надсилається. Тексти лежать в `src/lib/booking.ts`.",
      },
    },
  },
} satisfies Meta<typeof BookingForm>;
export default meta;
type Story = StoryObj<typeof meta>;

const submit = (c: ReturnType<typeof within>) => userEvent.click(c.getByRole("button", { name: COPY.submit }));

export const Default: Story = {};

export const Errors: Story = {
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await submit(c);
    const summary = await c.findByRole("group", { name: COPY.summaryTitle });
    await expect(summary).toHaveFocus();
    await expect(summary).toHaveAttribute("tabindex", "-1");
    for (const t of [COPY.errors.nameEmpty, COPY.errors.emailEmpty, COPY.errors.messageEmpty]) {
      await expect(c.getAllByText(t)).toHaveLength(2); // у зведенні й біля поля
    }
    const name = c.getByLabelText("Ваше ім'я");
    await expect(name).toHaveAttribute("aria-invalid", "true");
    const describedBy = name.getAttribute("aria-describedby")!;
    await expect(canvasElement.querySelector(`#${describedBy}`)).toHaveTextContent(`Помилка: ${COPY.errors.nameEmpty}`);
  },
};

export const InvalidEmail: Story = {
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.type(c.getByLabelText("Ваше ім'я"), "Олена");
    await userEvent.type(c.getByLabelText("Email"), "olena@");
    await userEvent.type(c.getByLabelText("Ваш запит"), "Хочу записатися.");
    await submit(c);
    await expect(await c.findAllByText(COPY.errors.emailInvalid)).toHaveLength(2);
    // введене не стерлося
    await expect(c.getByLabelText("Ваше ім'я")).toHaveValue("Олена");
    await expect(c.getByLabelText("Ваш запит")).toHaveValue("Хочу записатися.");
  },
};

export const MessageTooLong: Story = {
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.type(c.getByLabelText("Ваше ім'я"), "Олена");
    await userEvent.type(c.getByLabelText("Email"), "olena@example.com");
    const long = "а".repeat(MESSAGE_LIMIT + 1);
    const field = c.getByLabelText("Ваш запит");
    await userEvent.click(field);
    await userEvent.paste(long);
    await submit(c);
    await expect(await c.findAllByText(COPY.errors.messageTooLong)).toHaveLength(2);
    await expect(field).toHaveValue(long);
  },
};

export const BirthDataOptional: Story = {
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    // без дати й часу народження форма проходить
    await userEvent.type(c.getByLabelText("Ваше ім'я"), "Олена");
    await userEvent.type(c.getByLabelText("Email"), "olena@example.com");
    await userEvent.type(c.getByLabelText("Ваш запит"), "Хочу записатися на консультацію.");
    await submit(c);
    await expect(await c.findByText(COPY.success)).toBeInTheDocument();
  },
};

export const FutureBirthDate: Story = {
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.type(c.getByLabelText("Ваше ім'я"), "Олена");
    await userEvent.type(c.getByLabelText("Email"), "olena@example.com");
    await userEvent.type(c.getByLabelText("Ваш запит"), "Хочу записатися.");
    await fireEvent.change(c.getByLabelText("Дата народження"), { target: { value: "2999-01-01" } });
    await submit(c);
    await expect(await c.findAllByText(COPY.errors.birthDateFuture)).toHaveLength(2);
    await expect(c.getByLabelText("Дата народження")).toHaveValue("2999-01-01"); // введене не стерлося
  },
};

export const WithBirthData: Story = {
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.type(c.getByLabelText("Ваше ім'я"), "Олена");
    await userEvent.type(c.getByLabelText("Email"), "olena@example.com");
    await fireEvent.change(c.getByLabelText("Дата народження"), { target: { value: "1990-05-14" } });
    await fireEvent.change(c.getByLabelText("Час народження"), { target: { value: "07:45" } });
    await userEvent.type(c.getByLabelText("Ваш запит"), "Хочу розбір за картою народження.");
    await submit(c);
    await expect(await c.findByText(COPY.success)).toBeInTheDocument();
  },
};

export const Success: Story = {
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.type(c.getByLabelText("Ваше ім'я"), "  Олена  ");
    await userEvent.type(c.getByLabelText("Email"), "olena@example.com");
    await userEvent.type(c.getByLabelText("Ваш запит"), "Хочу записатися на консультацію.");
    await submit(c);
    await expect(await c.findByText(COPY.success)).toBeInTheDocument();
    await expect(canvasElement.querySelector("form")).toBeNull(); // форма зникає
    await expect(canvasElement.querySelector('[role="status"]')).toHaveTextContent(COPY.success);
  },
};

export const SubmitAgain: Story = {
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const fill = async () => {
      await userEvent.type(c.getByLabelText("Ваше ім'я"), "Олена");
      await userEvent.type(c.getByLabelText("Email"), "olena@example.com");
      await userEvent.type(c.getByLabelText("Ваш запит"), "Хочу записатися на консультацію.");
      await submit(c);
    };
    await fill();
    await expect(await c.findByText(COPY.success)).toBeInTheDocument();
    // кнопка повертає чисту форму, подяка зникає, курсор у першому полі
    await userEvent.click(c.getByRole("button", { name: COPY.again }));
    await expect(c.queryByText(COPY.success)).toBeNull();
    await expect(c.getByLabelText("Ваше ім'я")).toHaveValue("");
    await expect(c.getByLabelText("Ваше ім'я")).toHaveFocus();
    // і другу заявку можна надіслати
    await fill();
    await expect(await c.findByText(COPY.success)).toBeInTheDocument();
  },
};

const failAction = async (_p: BookingState, d: FormData): Promise<BookingState> => ({
  status: "error",
  message: COPY.sendFailed,
  values: { name: String(d.get("name")), email: String(d.get("email")), birthDate: "", birthTime: "", message: String(d.get("message")) },
});

export const SendFailure: Story = {
  args: { action: failAction },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.type(c.getByLabelText("Ваше ім'я"), "Олена");
    await userEvent.type(c.getByLabelText("Email"), "olena@example.com");
    await userEvent.type(c.getByLabelText("Ваш запит"), "Хочу записатися на консультацію.");
    await submit(c);
    const alert = await c.findByText(COPY.sendFailed);
    await expect(alert).toBeInTheDocument();
    // успіху немає, форма на місці, введене не стерлося
    await expect(c.queryByText(COPY.success)).toBeNull();
    await expect(c.getByLabelText("Ваше ім'я")).toHaveValue("Олена");
    await expect(c.getByLabelText("Ваш запит")).toHaveValue("Хочу записатися на консультацію.");
  },
};

export const Pending: Story = {
  args: { action: slow },
  parameters: { a11y: { test: "todo" } },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.type(c.getByLabelText("Ваше ім'я"), "Олена");
    await userEvent.type(c.getByLabelText("Email"), "olena@example.com");
    await userEvent.type(c.getByLabelText("Ваш запит"), "Вибір часу для переїзду.");
    await submit(c);
    await expect(await c.findByRole("button", { name: COPY.pending })).toBeDisabled();
  },
};
