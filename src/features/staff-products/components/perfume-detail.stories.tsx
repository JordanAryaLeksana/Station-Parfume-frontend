import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import PerfumeDetail from "./perfume-detail";
import {
  greenteaDetail,
  greenteaRow,
  kasturiDetail,
  kasturiRow,
  kasturiSpecialDetail,
  lavenderDetail,
  lavenderRow,
  melatiDetail,
  melatiHiddenRow,
  melatiRow,
} from "./product-fixtures";

const meta = {
  title: "Staff/Perfume Detail",
  component: PerfumeDetail,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The body of the page of one perfume at /admin/produk/[id], under its name. A card holds what is changed most: Bibit, to mark the oil as run out or back, and, for a perfume added on the admin pages, Tampil di website. While the perfume is shown the card links to its page on the website. Next to it, the rates per ml with the price of every size as it will be on the website, which follows the fields as they are typed; then Harga khusus and Nama dan keterangan, each opening its form in place of its block. Hapus parfum comes last. From 1180px the card and Hapus parfum are a narrow column on the right; below that the card comes first. After saving, the page stays, the forms show what is now stored, and a line with a gold check under what was saved says what changed.",
      },
    },
  },
  args: {
    row: kasturiRow,
    detail: kasturiDetail,
    onAvailability: () => {},
    onShown: () => {},
    onRates: () => {},
    onSpecialPrices: () => {},
    onTexts: () => {},
    onRemove: () => {},
  },
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-6xl px-5 pb-16 min-[980px]:px-10">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PerfumeDetail>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SpecialPrice: Story = {
  args: { detail: kasturiSpecialDetail },
  parameters: {
    docs: {
      description: {
        story:
          "A perfume with a special price on one size. The price table marks that size, and the line above Atur harga khusus names it.",
      },
    },
  },
};

export const SpecialPriceFormOpen: Story = {
  args: { detail: kasturiSpecialDetail, openForm: "special" },
};

export const TextsFormOpen: Story = {
  args: { openForm: "texts" },
};

export const OutOfStock: Story = {
  args: { row: lavenderRow, detail: lavenderDetail },
  parameters: {
    docs: {
      description: {
        story:
          "A perfume whose oil has run out. It stays on the website marked Stok habis, and the button brings it back.",
      },
    },
  },
};

export const Draft: Story = {
  args: { row: greenteaRow, detail: greenteaDetail },
  parameters: {
    docs: {
      description: {
        story:
          "A perfume that is still a draft and has no rates yet. The card says so instead of saying it can be bought, every price reads belum ada harga, and there is no link to the website.",
      },
    },
  },
};

export const AddedHere: Story = {
  args: { row: melatiRow, detail: melatiDetail },
  parameters: {
    docs: {
      description: {
        story:
          "A perfume that was added on the admin pages instead of through the catalog file. Only such a perfume has Tampil di website. The caption above Hapus parfum says that its poster has not been made yet.",
      },
    },
  },
};

export const Hidden: Story = {
  args: { row: melatiHiddenRow, detail: melatiDetail },
  parameters: {
    docs: {
      description: {
        story:
          "The same perfume while it is hidden. The card says Disembunyikan dari website, and the button shows it again.",
      },
    },
  },
};

export const PricesLoading: Story = {
  args: { detail: undefined },
};

export const PricesFailed: Story = {
  args: { detail: undefined, detailFailed: true, onRetryDetail: () => {} },
};

export const Saving: Story = {
  args: { saving: "rates" },
};

export const Saved: Story = {
  args: {
    outcome: {
      action: "availability",
      text: "Tersimpan. Kasturi Kijang sekarang bertanda bibit habis. Website sudah mengikuti.",
    },
  },
};

export const Refused: Story = {
  args: {
    outcome: {
      action: "rates",
      text: "Tidak bisa terhubung ke server. Periksa koneksi lalu coba lagi.",
      failed: true,
    },
  },
};

export const Phone: Story = {
  globals: { viewport: { value: "mobile2" } },
};
