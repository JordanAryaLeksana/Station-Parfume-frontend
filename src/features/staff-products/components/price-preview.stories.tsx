import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import PricePreview from "./price-preview";
import {
  bulkPriceLines,
  kasturiPriceLines,
  kasturiRaisedPriceLines,
  specialPriceLines,
} from "./product-fixtures";

const meta = {
  title: "Staff/Price Preview",
  component: PricePreview,
  parameters: {
    docs: {
      description: {
        component:
          "The price table inside the rate forms, on the page of a perfume and in the tools of /admin/produk: one row per bottle size, one column per blend. It shows what a buyer pays on the website, and follows the rates as they are typed: a price that will change shows the new amount in bold with the present one struck through under it. A size with a special price says so and does not move with the rate, and a blend that is not sold in a size shows a dash.",
      },
    },
  },
  args: {
    title: "Harga di website",
    emptyText: "belum ada harga",
    lines: kasturiPriceLines,
  },
  decorators: [
    (Story) => (
      <div className="w-120 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PricePreview>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Changed: Story = {
  args: {
    title: "Harga di website setelah disimpan",
    lines: kasturiRaisedPriceLines,
  },
};

export const SpecialPrice: Story = {
  args: {
    title: "Harga di website setelah disimpan",
    note: "Ukuran dengan harga khusus tidak ikut berubah saat tarif diganti.",
    lines: specialPriceLines,
  },
};

export const ForManyPerfumes: Story = {
  args: {
    title: "Harga dengan tarif baru",
    note: "Untuk ukuran yang dijual di semua parfum. Ukuran dengan harga khusus tidak ikut berubah.",
    emptyText: "tidak berubah",
    lines: bulkPriceLines,
  },
  parameters: {
    docs: {
      description: {
        story:
          "In the form that changes many rates at once only the new price is known, and a blend whose rate is left empty reads tidak berubah.",
      },
    },
  },
};
