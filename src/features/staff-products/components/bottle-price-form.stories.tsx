import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import BottlePriceForm from "./bottle-price-form";
import { staffRateTiers, staffSizes } from "./product-fixtures";

const meta = {
  title: "Staff/Bottle Price Form",
  component: BottlePriceForm,
  parameters: {
    docs: {
      description: {
        component:
          "The form behind Ubah harga botol at /admin/produk. One field per bottle size. The bottle price is part of every perfume's price (rate × ml + bottle price), so a change here moves the price of every perfume in that size, except a size with a special price. The table under the fields is an example for the largest group of perfumes with the same rates, and follows the fields as they are typed. Only the sizes that changed are sent.",
      },
    },
  },
  args: {
    sizes: staffSizes,
    exampleTier: staffRateTiers[0],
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
} satisfies Meta<typeof BottlePriceForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Saving: Story = {
  args: { pending: true },
};

export const PartlyFailed: Story = {
  args: {
    errorMessage:
      "Tersimpan. Harga botol 20 ml sekarang Rp6.000,00. Website sudah mengikuti. Harga botol 30 ml gagal disimpan. Tidak bisa terhubung ke server. Periksa koneksi lalu coba lagi.",
  },
};

export const WithExtraSize: Story = {
  args: {
    sizes: [
      ...staffSizes,
      {
        ...staffSizes[2],
        id: 7,
        label: "100 ml",
        volume_ml: 100,
        bottle_price: 8000,
        is_default: false,
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "A size that only some perfumes are sold in says so under its field, and is left out of the example table.",
      },
    },
  },
};

export const NoExample: Story = {
  args: { exampleTier: null },
  parameters: {
    docs: {
      description: {
        story: "Without a perfume that has rates there is no example table.",
      },
    },
  },
};
