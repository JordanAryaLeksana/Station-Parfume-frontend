import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { staffList } from "@/features/staff-orders/components/staff-fixtures";

import LatestOrders from "./latest-orders";

const meta = {
  title: "Staff/Overview/Latest Orders",
  component: LatestOrders,
  parameters: {
    docs: {
      description: {
        component:
          "On Ringkasan: the five newest orders of every status, as the rows of the order list, with Semua pesanan leading to the list. It shares its request with the Semua tab of the order list, so both stay the same and refresh every minute.",
      },
    },
  },
  args: {
    orders: staffList.slice(0, 5),
  },
  decorators: [
    (Story) => (
      <div className="w-160 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof LatestOrders>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Newest: Story = {};

export const NoOrdersYet: Story = {
  args: { orders: [] },
};

export const Loading: Story = {
  args: { orders: null },
};

export const Failed: Story = {
  args: { orders: null, failed: true, onRetry: () => {} },
};
