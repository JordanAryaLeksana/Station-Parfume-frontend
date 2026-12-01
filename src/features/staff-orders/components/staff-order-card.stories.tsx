import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import StaffOrderCard from "./staff-order-card";
import { staffList, staffPaid } from "./staff-fixtures";

const meta = {
  title: "Staff/Staff Order Card",
  component: StaffOrderCard,
  parameters: {
    docs: {
      description: {
        component:
          "One order in the staff list at /admin/pesanan: number and status, the recipient, how it is delivered (courier, how shipping is paid, city), what is in it, when it was paid, and the total. The whole card opens the order. Orders waiting to be processed are gold and a parcel back at the shop is red, so the ones that need a hand stand out on a phone.",
      },
    },
  },
  args: { order: staffPaid },
  decorators: [
    (Story) => (
      <ul className="w-160 max-w-full border-t border-border">
        <Story />
      </ul>
    ),
  ],
} satisfies Meta<typeof StaffOrderCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WaitingToBeProcessed: Story = {};

export const List: Story = {
  render: () => (
    <>
      {staffList.map((order) => (
        <StaffOrderCard key={order.id} order={order} />
      ))}
    </>
  ),
};
