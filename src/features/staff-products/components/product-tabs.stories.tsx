import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import ProductTabs from "./product-tabs";

const meta = {
  title: "Staff/Product Tabs",
  component: ProductTabs,
  parameters: {
    docs: {
      description: {
        component:
          "The two parts of the product area, under the page title: Parfum (/admin/produk) and Barang jadi (/admin/produk/barang). They are links in the same style as the status tabs of the staff orders.",
      },
    },
  },
  args: { current: "parfum" },
} satisfies Meta<typeof ProductTabs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Parfum: Story = {};

export const BarangJadi: Story = {
  args: { current: "barang" },
};
