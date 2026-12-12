import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import OrderFlow from "./order-flow";

const meta = {
  title: "Staff/Overview/Order Flow",
  component: OrderFlow,
  parameters: {
    docs: {
      description: {
        component:
          "The first thing on Ringkasan (/admin): the way an order goes, drawn on the measuring ruler of the site. Four stations, Perlu diproses, Diproses, Dikirim and Selesai, each with its number in large tabular figures and a line on what it means, and each a link to that tab of the order list. A station with orders has a solid gold mark on the ruler, an empty one an outlined mark, and paid orders that wait put their number in gold. Parcels back at the shop are the exception to the line, so they get a box of their own, in Danger, only when there are any. Two columns on phones, four from 760px.",
      },
    },
  },
  args: {
    counts: { PAID: 3, PROCESSING: 1, SHIPPED: 4, COMPLETED: 128 },
  },
  decorators: [
    (Story) => (
      <div className="w-240 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof OrderFlow>;

export default meta;

type Story = StoryObj<typeof meta>;

export const OrdersWaiting: Story = {};

export const ParcelsBackAtTheShop: Story = {
  args: {
    counts: { PAID: 1, PROCESSING: 0, SHIPPED: 2, RETURNED: 2, COMPLETED: 61 },
  },
};

export const NothingWaiting: Story = {
  args: { counts: { SHIPPED: 1, COMPLETED: 40 } },
  parameters: {
    docs: {
      description: {
        story:
          "A status the server does not count yet reads 0, with an outlined mark.",
      },
    },
  },
};

export const Loading: Story = {
  args: { counts: null },
};

export const Failed: Story = {
  args: { counts: null, failed: true, onRetry: () => {} },
};

export const Phone: Story = {
  globals: { viewport: { value: "mobile2" } },
};
