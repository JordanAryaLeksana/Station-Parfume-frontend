import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  cancelledOrder,
  pickedUpOrder,
  returnedOrder,
  shippedCodOrder,
  unpaidOrder,
} from "./order-fixtures";
import OrderRow from "./order-row";

const meta = {
  title: "Order/Order Row",
  component: OrderRow,
  parameters: {
    docs: {
      description: {
        component:
          "One order in the /pesanan list: number and date, the first item (and how many others), the buyer's status label, and the total. The whole row links to the order. Unpaid orders are gold, a parcel back at the shop is red, finished-off orders are muted.",
      },
    },
  },
  args: { order: unpaidOrder },
  decorators: [
    (Story) => (
      <ul className="w-160 max-w-full border-t border-border">
        <Story />
      </ul>
    ),
  ],
} satisfies Meta<typeof OrderRow>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Unpaid: Story = {};

export const List: Story = {
  render: () => (
    <>
      {[
        unpaidOrder,
        shippedCodOrder,
        returnedOrder,
        pickedUpOrder,
        cancelledOrder,
      ].map((order, index) => (
        <OrderRow key={index} order={{ ...order, id: index + 1 }} />
      ))}
    </>
  ),
};
