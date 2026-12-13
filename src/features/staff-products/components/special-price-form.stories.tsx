import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { perfumeName, specialLines } from "../labels";
import {
  greenteaDetail,
  greenteaRow,
  kasturiRow,
  kasturiSpecialLines,
} from "./product-fixtures";
import SpecialPriceForm from "./special-price-form";

const meta = {
  title: "Staff/Special Price Form",
  component: SpecialPriceForm,
  parameters: {
    docs: {
      description: {
        component:
          "The form behind Atur harga khusus on the page of a perfume at /admin/produk/[id], in place of the Harga khusus block. One group per bottle size, one field per blend. A filled field is the price a buyer pays for that size, in place of the normal price (rate × ml + bottle price); an empty field goes back to the normal price. Under each field is that normal price, so the special price can be compared with it. Only the fields that changed are sent.",
      },
    },
  },
  args: {
    name: perfumeName(kasturiRow),
    lines: kasturiSpecialLines,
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
} satisfies Meta<typeof SpecialPriceForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Saving: Story = {
  args: { pending: true },
};

export const Refused: Story = {
  args: {
    errorMessage:
      "Tidak bisa terhubung ke server. Periksa koneksi lalu coba lagi.",
  },
};

export const NoRatesYet: Story = {
  args: {
    name: perfumeName(greenteaRow),
    lines: specialLines(greenteaDetail, greenteaRow.scent),
  },
  parameters: {
    docs: {
      description: {
        story:
          "A perfume without rates. A special price can still be set; the line under each field says there is no rate to compare with.",
      },
    },
  },
};
