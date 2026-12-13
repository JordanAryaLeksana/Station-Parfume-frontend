import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import GoodsDetail from "./goods-detail";
import { carPerfume, sprayBottle } from "./product-fixtures";

const meta = {
  title: "Staff/Goods Detail",
  component: GoodsDetail,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The body of the page of one ready-made item at /admin/produk/barang/[id], under its name. A card says whether the item is on the website, with a link to its page there while it is shown. Next to it, the form with its name and the price of each choice, then the Pilihan block, and Hapus barang last. From 1180px the card and Hapus barang are a narrow column on the right; below that the card comes first. Tambah pilihan puts the form for a new choice in place of the first form; Tutup brings the first form back. Hapus barang puts the question before deleting in place of its block. After saving, the page stays and a line with a gold check under what was saved says what changed.",
      },
    },
  },
  args: {
    product: carPerfume,
    onSave: () => {},
    onAddChoice: () => {},
    onRemove: () => {},
  },
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-6xl px-5 pb-16 min-[980px]:px-10">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof GoodsDetail>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OneChoiceWithoutName: Story = {
  args: { product: sprayBottle },
  parameters: {
    docs: {
      description: {
        story:
          "An item sold as one thing, without named choices. The Pilihan block says that adding a choice also names the one it has.",
      },
    },
  },
};

export const AddingAChoice: Story = {
  args: { addingChoice: true },
};

export const Saving: Story = {
  args: { saving: "goods" },
};

export const Saved: Story = {
  args: {
    outcome: {
      action: "goods",
      text: "Tersimpan. Harga Parfum mobil, Mangga sekarang Rp12.000,00. Website sudah mengikuti.",
    },
  },
};

export const Refused: Story = {
  args: {
    outcome: {
      action: "goods",
      text: "Tidak bisa terhubung ke server. Periksa koneksi lalu coba lagi.",
      failed: true,
    },
  },
};

export const Phone: Story = {
  globals: { viewport: { value: "mobile2" } },
};
