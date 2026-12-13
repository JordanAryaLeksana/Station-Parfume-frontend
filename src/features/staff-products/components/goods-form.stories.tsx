import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import GoodsForm from "./goods-form";
import { carPerfume, staffGoods } from "./product-fixtures";

const meta = {
  title: "Staff/Goods Form",
  component: GoodsForm,
  parameters: {
    docs: {
      description: {
        component:
          "The form of one ready-made item on its page at /admin/produk/barang/[id]: its name, then one row per choice with the price and whether that choice is sold on the website. An item without named choices has a single price. A choice cannot be sold without a price. Only what changed is sent.",
      },
    },
  },
  args: {
    product: staffGoods[0],
    onSubmit: () => {},
    onClose: () => {},
  },
  decorators: [
    (Story) => (
      <div className="w-192 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof GoodsForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithChoices: Story = {
  args: { product: carPerfume },
  parameters: {
    docs: {
      description: {
        story:
          "An item with several choices. Apel is not sold: its box is not ticked.",
      },
    },
  },
};

export const NoPriceYet: Story = {
  args: { product: staffGoods[3] },
  parameters: {
    docs: {
      description: {
        story:
          "Choices that have no price yet are not on the website. Ticking one without a price is refused in words.",
      },
    },
  },
};

export const Saving: Story = {
  args: { product: carPerfume, pending: true },
};

export const Refused: Story = {
  args: {
    product: carPerfume,
    errorMessage:
      "Tidak bisa terhubung ke server. Periksa koneksi lalu coba lagi.",
  },
};
