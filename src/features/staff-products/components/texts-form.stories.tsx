import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { perfumeName } from "../labels";
import { greenteaRow, kasturiRow } from "./product-fixtures";
import TextsForm from "./texts-form";

const meta = {
  title: "Staff/Texts Form",
  component: TextsForm,
  parameters: {
    docs: {
      description: {
        component:
          "The form behind Ubah keterangan on the page of a perfume at /admin/produk/[id], in place of the Nama dan keterangan block: the name, the description, Inspired by, the two aroma families, who it is for and the moments it suits. These are the texts of the perfume's card and page on the website. Only the fields that changed are sent. A new name does not change the address of the page.",
      },
    },
  },
  args: {
    name: perfumeName(kasturiRow),
    product: kasturiRow.product,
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
} satisfies Meta<typeof TextsForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithInspiredBy: Story = {
  args: {
    product: {
      ...kasturiRow.product,
      inspired_by: "Minyak kasturi klasik",
      audience: "pria",
      occasions: ["harian", "kantor", "malam", "ibadah"],
    },
  },
};

export const MostlyEmpty: Story = {
  args: {
    name: perfumeName(greenteaRow),
    product: greenteaRow.product,
  },
  parameters: {
    docs: {
      description: {
        story:
          "A perfume with only its name and aroma families: no description, nobody it is for, no moments.",
      },
    },
  },
};

export const Saving: Story = {
  args: { pending: true },
};

export const Refused: Story = {
  args: {
    errorMessage:
      "Tidak bisa terhubung ke server. Periksa koneksi lalu coba lagi.",
  },
};
