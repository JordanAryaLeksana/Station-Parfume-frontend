import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { BagContents } from "./bag-view";
import {
  aignerBlackLine,
  alRehabLine,
  cartOf,
  bacaratExclusiveLine,
  soldOutLine,
} from "./cart-fixtures";

const meta = {
  title: "Cart/Bag Contents",
  component: BagContents,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The filled bag at /tas: the lines on the left and the total on the right, which stays in view while the list scrolls. On phones the total moves under the list. The payment button leads to /checkout. The page around it (BagView) also shows loading, signed out and failed states; those need the backend, so they are checked in the running app. The empty bag has its own story, Cart/Bag Empty.",
      },
    },
  },
  args: {
    cart: cartOf([aignerBlackLine, bacaratExclusiveLine, alRehabLine]),
  },
  decorators: [
    (Story) => (
      <div className="px-5 pt-24 pb-10 min-[980px]:px-10">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof BagContents>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OneItem: Story = {
  args: { cart: cartOf([aignerBlackLine]) },
};

export const WithUnavailable: Story = {
  args: { cart: cartOf([aignerBlackLine, soldOutLine]) },
  parameters: {
    docs: {
      description: {
        story:
          "The unavailable line stays in the list but not in the total: 2 barang, Rp100.000.",
      },
    },
  },
};

export const Phone: Story = {
  globals: { viewport: { value: "mobile2" } },
};
