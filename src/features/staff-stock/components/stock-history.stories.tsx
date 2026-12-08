import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { stockMovements } from "./stock-fixtures";
import StockHistory from "./stock-history";

const meta = {
  title: "Staff/Stock History",
  component: StockHistory,
  parameters: {
    docs: {
      description: {
        component:
          "The last 20 stock changes of one item, newest first, shown under the stock form at /admin/stok: the time, what happened, by how much, what the stock became, who did it (kamu or staf lain) and the note. Sales come from paid orders on the website and have nobody's name.",
      },
    },
  },
  args: { movements: stockMovements, currentUserId: "1" },
  decorators: [
    (Story) => (
      <div className="w-160 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StockHistory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Loading: Story = { args: { movements: undefined } };

export const Failed: Story = {
  args: { movements: undefined, failed: true, onRetry: () => {} },
};

export const NothingYet: Story = { args: { movements: [] } };
