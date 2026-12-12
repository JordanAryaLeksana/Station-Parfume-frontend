import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import NewChoiceForm from "./new-choice-form";
import { carPerfume, sprayBottle } from "./product-fixtures";

const meta = {
  title: "Staff/New Choice Form",
  component: NewChoiceForm,
  parameters: {
    docs: {
      description: {
        component:
          "The form behind Tambah pilihan on the page of a ready-made item at /admin/produk/barang/[id]. It asks for the name of the choice, its price and the stock the shop has now, which is recorded in the stock history as Stok awal. Dijual di website is ticked from the start, and a choice that is sold needs a price. A name already used by another choice of the item is refused before sending.",
      },
    },
  },
  args: {
    product: carPerfume,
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
} satisfies Meta<typeof NewChoiceForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NamingTheFirstChoice: Story = {
  args: { product: sprayBottle },
  parameters: {
    docs: {
      description: {
        story:
          "An item that has a single choice without a name. The form also asks a name for that choice, so that buyers can tell the two apart. The hint under it repeats its price.",
      },
    },
  },
};

export const NameTaken: Story = {
  args: {
    nameError:
      "Sudah ada pilihan dengan nama ini atau yang hampir sama. Pakai nama lain.",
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
