import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { staffPerfumes } from "@/features/staff-products/components/product-fixtures";
import { stockProducts } from "@/features/staff-stock/components/stock-fixtures";

import { lowStock, perfumesOut } from "../watch";
import StockWatch from "./stock-watch";

const meta = {
  title: "Staff/Overview/Stock Watch",
  component: StockWatch,
  parameters: {
    docs: {
      description: {
        component:
          "On Ringkasan, for owner and admin: what is about to run out. Ready-made items that are on sale with 3 or fewer on the shelf, the empty ones first, and perfumes whose oil is marked out. Each group shows six rows at most, says how many more there are, and ends with a link to the page where it is fixed (Catat stok, Atur bibit). The name of a perfume opens its own page, where Bibit sudah ada lagi is the first button. It reads the same requests as the Stok and Produk pages, so opening those pages after it costs no new wait.",
      },
    },
  },
  args: {
    goods: lowStock(stockProducts),
    perfumes: perfumesOut(staffPerfumes),
  },
  decorators: [
    (Story) => (
      <div className="w-88 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StockWatch>;

export default meta;

type Story = StoryObj<typeof meta>;

export const SomethingRunsOut: Story = {};

export const ManyItems: Story = {
  args: {
    goods: Array.from({ length: 9 }, (_, index) => ({
      id: index + 1,
      name: `Parfum mobil, aroma ${index + 1}`,
      stock: index % 4,
    })),
    perfumes: [],
  },
};

export const AllFine: Story = {
  args: { goods: [], perfumes: [] },
};

export const Loading: Story = {
  args: { goods: null, perfumes: null },
};

export const Failed: Story = {
  args: { goods: null, perfumes: null, failed: true, onRetry: () => {} },
};
