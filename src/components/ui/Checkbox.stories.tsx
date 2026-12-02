import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Checkbox } from "./Checkbox";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  args: { children: "Погоджуюсь на обробку моїх даних для зв'язку щодо консультації." },
  decorators: [(Story) => <div className="w-96"><Story /></div>],
  parameters: {
    docs: {
      description: {
        component:
          "Галочка згоди. Клік по тексту теж ставить галочку, зона дотику не менше 44px. Не став попередньо відміченою: згоду дають свідомо.",
      },
    },
  },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Hover: Story = { parameters: { pseudo: { hover: true } } };
export const Focus: Story = { parameters: { pseudo: { focusVisible: true } } };
export const Disabled: Story = { args: { disabled: true } };
export const Checked: Story = { args: { defaultChecked: true } };
export const WithError: Story = { args: { error: "Потрібна згода на обробку даних." } };
