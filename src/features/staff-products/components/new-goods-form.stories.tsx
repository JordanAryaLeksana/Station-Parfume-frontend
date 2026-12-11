import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import NewGoodsForm from "./new-goods-form";
import { staffCategories } from "./product-fixtures";

const meta = {
  title: "Staff/New Goods Form",
  component: NewGoodsForm,
  parameters: {
    docs: {
      description: {
        component:
          "The form behind Tambah barang at /admin/produk/barang. It asks for the name, the category, one price and the stock the shop has now, which is recorded in the stock history as Stok awal. Dijual di website is ticked from the start, and an item that is sold needs a price. Until its photo is added to the website, the card of the item shows the name of its category.",
      },
    },
  },
  args: {
    categories: staffCategories,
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
} satisfies Meta<typeof NewGoodsForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NameTaken: Story = {
  args: {
    nameError:
      "Sudah ada produk dengan nama ini atau yang hampir sama, bisa juga produk lama yang sudah diarsipkan atau dihapus. Pakai nama lain.",
  },
};

export const Saving: Story = {
  args: { pending: true },
};

export const Failed: Story = {
  args: {
    errorMessage:
      "Tidak bisa terhubung ke server. Periksa koneksi lalu coba lagi.",
  },
};
