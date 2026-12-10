import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import GoodsPanel from "./goods-panel";
import { carPerfume, sprayBottle } from "./product-fixtures";

const meta = {
  title: "Staff/Goods Panel",
  component: GoodsPanel,
  parameters: {
    docs: {
      description: {
        component:
          "What opens under a ready-made item at /admin/produk/barang: the form with its name and prices, the Pilihan block, and Hapus barang. Tambah pilihan puts the form for a new choice in place of the first form; Tutup brings the first form back. Hapus barang puts the question before deleting in place of its block.",
      },
    },
  },
  args: {
    product: carPerfume,
    onSave: () => {},
    onAddChoice: () => {},
    onRemove: () => {},
    onClose: () => {},
  },
  decorators: [
    (Story) => (
      <div className="w-192 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof GoodsPanel>;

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

export const Saving: Story = {
  args: { saving: "goods" },
};
