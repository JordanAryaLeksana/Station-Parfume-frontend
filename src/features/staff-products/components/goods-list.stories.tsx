import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import GoodsList from "./goods-list";
import { staffGoods } from "./product-fixtures";

const meta = {
  title: "Staff/Goods List",
  component: GoodsList,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The list of /admin/produk/barang. From 720px it is a table: the item with, under it, why the item or some of its choices are not on the website; how many choices it has; and its price, or the range of its prices. Below 720px each item is a row with the same facts as captions and an arrow. A row opens the item's own page at /admin/produk/barang/[id], where it is changed. In the table a click anywhere on the row does what the name does, which is the link a keyboard reaches.",
      },
    },
  },
  args: { goods: staffGoods },
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-330 px-5 pb-16 min-[980px]:px-10">
        <div className="max-w-4xl">
          <Story />
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof GoodsList>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "mobile2" } },
};
