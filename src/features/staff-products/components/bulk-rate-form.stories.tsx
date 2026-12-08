import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { perfumeName } from "../labels";
import BulkRateForm from "./bulk-rate-form";
import {
  staffPerfumeRows,
  staffRateTiers,
  staffSizes,
} from "./product-fixtures";

const pickedIds = staffRateTiers[0].scentIds;
const pickedNames = staffPerfumeRows
  .filter(({ scent }) => pickedIds.includes(scent.id))
  .map(perfumeName);

const meta = {
  title: "Staff/Bulk Rate Form",
  component: BulkRateForm,
  parameters: {
    docs: {
      description: {
        component:
          "The form behind Ubah tarif banyak sekaligus at /admin/produk. Perfumes are ticked in the list below it, or a whole group is ticked with one of the quick picks, which group the perfumes by the rates they have now. One new rate per blend is then given to every ticked perfume; a blend left empty keeps its rate. Once a rate is typed, a table shows what each size will cost with it. While saving it counts the perfumes done, and when some fail they stay ticked so saving again only retries those.",
      },
    },
  },
  args: {
    tiers: staffRateTiers,
    selectedIds: [],
    selectedNames: [],
    sizes: staffSizes,
    onToggleTier: () => {},
    onClear: () => {},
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
} satisfies Meta<typeof BulkRateForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Picked: Story = {
  args: { selectedIds: pickedIds, selectedNames: pickedNames },
};

export const Saving: Story = {
  args: {
    selectedIds: pickedIds,
    selectedNames: pickedNames,
    pending: true,
    progress: 2,
  },
};

export const PartlyFailed: Story = {
  args: {
    selectedIds: pickedIds.slice(0, 1),
    selectedNames: pickedNames.slice(0, 1),
    errorMessage: `3 parfum tersimpan, 1 gagal: ${pickedNames[0]}. Yang gagal masih dicentang, jadi tinggal simpan lagi. Tidak bisa terhubung ke server. Periksa koneksi lalu coba lagi.`,
  },
};

export const NoRatesYet: Story = {
  args: { tiers: [] },
  parameters: {
    docs: {
      description: {
        story: "A catalog without perfumes to group has no quick picks.",
      },
    },
  },
};
