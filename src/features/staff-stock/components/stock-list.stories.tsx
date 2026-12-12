import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { stockGroups, stockGroupsOut, stockMovements } from "./stock-fixtures";
import StockHistory from "./stock-history";
import StockList from "./stock-list";

const meta = {
  title: "Staff/Stock List",
  component: StockList,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The body of /admin/stok: every item whose stock is counted, grouped by product under thin rules. A product with one unnamed choice is a single row; a product with several choices gets a heading and one inset row per choice. The number on the right is what is on the shelf, and Habis in gold marks an empty one. From 720px the rows line up as columns: Ditahan (held by unpaid orders), Bisa dibeli, and Stok di toko; below 720px a caption under the name says when part of the stock is held. Another caption says why the item is not sold on the website yet. A row is a button: it opens the stock form in place (Barang masuk, Barang keluar, Hitung ulang) with the item's history under it, or beside it from 1180px. After saving, the form closes and the row says what the stock is now.",
      },
    },
  },
  args: {
    groups: stockGroups,
    onToggle: () => {},
    onSubmit: () => {},
  },
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-330 px-5 pb-16 min-[980px]:px-10">
        <div className="max-w-5xl">
          <Story />
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof StockList>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const RowOpen: Story = {
  args: {
    openId: 4,
    history: <StockHistory movements={stockMovements} currentUserId="1" />,
  },
};

export const Saving: Story = {
  args: {
    openId: 4,
    pending: true,
    history: <StockHistory movements={stockMovements} currentUserId="1" />,
  },
};

export const Refused: Story = {
  args: {
    openId: 4,
    errorMessage:
      "Stoknya tidak cukup untuk dikurangi sebanyak itu. Angka terbaru sudah dimuat, coba lagi.",
    history: <StockHistory movements={stockMovements} currentUserId="1" />,
  },
};

export const Saved: Story = {
  args: {
    done: {
      variantId: 4,
      text: "Tersimpan. Stok PARFUM MOBIL, Jeruk sekarang 12. Website sudah mengikuti.",
    },
  },
};

export const OnlyOutOfStock: Story = {
  args: { groups: stockGroupsOut },
  parameters: {
    docs: {
      description: {
        story:
          "With Hanya yang habis ticked, a product's heading says how many of its choices are shown.",
      },
    },
  },
};

export const Phone: Story = {
  args: RowOpen.args,
  globals: { viewport: { value: "mobile2" } },
};
