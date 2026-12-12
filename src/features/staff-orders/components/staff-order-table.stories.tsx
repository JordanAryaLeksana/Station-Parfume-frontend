import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { staffList, staffPaid, staffReturned } from "./staff-fixtures";
import StaffOrderTable from "./staff-order-table";

const meta = {
  title: "Staff/Staff Order Table",
  component: StaffOrderTable,
  parameters: {
    docs: {
      description: {
        component:
          "The staff order list at /admin/pesanan from 1180px, where a laptop has room for one order per line: the number with when it was paid (or made, while unpaid), the recipient, how it is delivered, what is in it, the staff status and the total. Column titles in muted label text, rows under thin rules. The whole row opens the order: a click anywhere on it does what the number does, which is the link a keyboard reaches. The row turns faint on hover and the number gold. Selecting text in a row to copy it does not open the order. Waiting orders are gold and a parcel back at the shop is red, as on the rows of a phone, which keep the card layout below 1180px.",
      },
    },
  },
  args: {
    orders: staffList,
    caption: "Pesanan, tab Semua",
  },
  decorators: [
    (Story) => (
      <div className="w-280 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StaffOrderTable>;

export default meta;

type Story = StoryObj<typeof meta>;

export const AllOrders: Story = {};

export const WaitingAndReturned: Story = {
  args: {
    orders: [staffPaid, staffReturned],
    caption: "Pesanan, tab Perlu diproses",
  },
};
