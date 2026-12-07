import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import BagLine from "./bag-line";
import {
  aignerBlackLine,
  alRehabLine,
  bacaratExclusiveLine,
  soldOutLine,
} from "./cart-fixtures";

const meta = {
  title: "Cart/Bag Line",
  component: BagLine,
  parameters: {
    docs: {
      description: {
        component:
          "One line of the bag at /tas: the product's photo, the name linking back to the product, the variant and its price per bottle, the quantity stepper (up to 20, or the stock when it is counted), Hapus, and the subtotal. The stepper and Hapus call the backend, so they only work in the running app.",
      },
    },
  },
  argTypes: {
    item: {
      control: "object",
      description: "One item of GET /cart (CartItem in types.ts).",
    },
  },
  decorators: [
    (Story) => (
      <ul className="w-160 max-w-full border-t border-border">
        <Story />
      </ul>
    ),
  ],
} satisfies Meta<typeof BagLine>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Perfume: Story = { args: { item: aignerBlackLine } };

export const Exclusive: Story = { args: { item: bacaratExclusiveLine } };

export const GeneralWithStock: Story = {
  args: { item: alRehabLine },
  parameters: {
    docs: {
      description: {
        story:
          "A general product: no photo yet, and + stops at the 5 left in stock.",
      },
    },
  },
};

export const Unavailable: Story = {
  args: { item: soldOutLine },
  parameters: {
    docs: {
      description: {
        story:
          "Out of stock or no longer sold: the line says so, and the backend leaves it out of the total.",
      },
    },
  },
};

export const Phone: Story = {
  args: { item: aignerBlackLine },
  globals: { viewport: { value: "mobile2" } },
};
