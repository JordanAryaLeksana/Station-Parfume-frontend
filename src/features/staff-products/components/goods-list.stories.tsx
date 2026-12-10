import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import GoodsList from "./goods-list";
import GoodsPanel from "./goods-panel";
import { carPerfume, staffGoods } from "./product-fixtures";

const meta = {
  title: "Staff/Goods List",
  component: GoodsList,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The body of /admin/produk/barang: one row per ready-made item under thin rules, with its price as a caption (or the number of choices and their price range). A second caption says why an item, or some of its choices, is not on the website. A row is a button: it opens the item's form in place, with Tambah pilihan under it. After saving, the form closes and the row says what was saved.",
      },
    },
  },
  args: {
    goods: staffGoods,
    onToggle: () => {},
  },
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-330 px-5 pb-16 min-[980px]:px-10">
        <div className="max-w-3xl">
          <Story />
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof GoodsList>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const RowOpen: Story = {
  args: {
    openId: carPerfume.id,
    panel: (
      <GoodsPanel
        product={carPerfume}
        onSave={() => {}}
        onAddChoice={() => {}}
        onRemove={() => {}}
        onClose={() => {}}
      />
    ),
  },
};

export const Saved: Story = {
  args: {
    done: {
      productId: staffGoods[0].id,
      text: "Tersimpan. Harga Botol spray sekarang Rp6.500,00. Website sudah mengikuti.",
    },
  },
};
