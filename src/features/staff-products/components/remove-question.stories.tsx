import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import RemoveQuestion from "./remove-question";

const meta = {
  title: "Staff/Remove Question",
  component: RemoveQuestion,
  parameters: {
    docs: {
      description: {
        component:
          "The question before a product is deleted, on the page of a perfume (/admin/produk/[id]) or of a ready-made item (/admin/produk/barang/[id]). It takes the place of the Hapus block, in place and without an overlay. The question repeats the name and says the deletion cannot be undone; the list says what disappears and what stays. Focus moves to the question, not to a button, so a second Enter deletes nothing.",
      },
    },
  },
  args: {
    id: "produk-hapus-tanya",
    question: "Hapus Kasturi Kijang? Ini tidak bisa dibatalkan.",
    lines: [
      "Parfum ini hilang dari website dan dari halaman ini.",
      "Pesanan yang sudah masuk tetap utuh, begitu juga pembayarannya.",
      "Namanya tidak bisa dipakai lagi untuk parfum baru.",
    ],
    confirmLabel: "Ya, hapus parfum ini",
    onConfirm: () => {},
    onCancel: () => {},
  },
  decorators: [
    (Story) => (
      <div className="w-192 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof RemoveQuestion>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Perfume: Story = {};

export const ReadyMadeItem: Story = {
  args: {
    id: "barang-hapus-tanya",
    question: "Hapus Botol spray? Ini tidak bisa dibatalkan.",
    lines: [
      "Barang ini hilang dari website, dari halaman ini, dan dari halaman Stok.",
      "Pesanan yang sudah masuk tetap utuh, begitu juga pembayaran dan riwayat stoknya.",
      "Namanya tidak bisa dipakai lagi untuk barang baru.",
    ],
    confirmLabel: "Ya, hapus barang ini",
  },
};

export const Removing: Story = {
  args: { pending: true },
};

export const Failed: Story = {
  args: {
    errorMessage:
      "Tidak bisa terhubung ke server. Periksa koneksi lalu coba lagi.",
  },
};
