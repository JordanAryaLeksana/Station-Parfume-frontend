import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import NewPerfumeForm from "./new-perfume-form";
import { staffCommonRates, staffSizes } from "./product-fixtures";

const meta = {
  title: "Staff/New Perfume Form",
  component: NewPerfumeForm,
  parameters: {
    docs: {
      description: {
        component:
          "The form behind Tambah parfum at /admin/produk. It asks for the name, the grade, the two rates per ml, and the same facts as the Keterangan form of a perfume. Once a rate is typed, a table shows what each bottle size will cost. The new perfume gets every default bottle size in both blends at once. A box that is ticked from the start puts it on the website right away; without it the perfume is saved hidden and is shown later from its own page. Until a poster with its name is made, the website shows the photo of the Station Parfume bottles.",
      },
    },
  },
  args: {
    sizes: staffSizes,
    commonRates: staffCommonRates,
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
} satisfies Meta<typeof NewPerfumeForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NameTaken: Story = {
  args: {
    nameError:
      "Sudah ada produk dengan nama ini atau yang hampir sama, bisa juga produk lama yang sudah diarsipkan atau dihapus. Pakai nama lain.",
  },
  parameters: {
    docs: {
      description: {
        story:
          "The server refused the name, because the address made from it belongs to another product. The message sits under the name and the focus returns to that field.",
      },
    },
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

export const WithoutCommonRates: Story = {
  args: { commonRates: {} },
  parameters: {
    docs: {
      description: {
        story:
          "No perfume of this grade has rates yet, so there is no line that names the usual rates.",
      },
    },
  },
};
