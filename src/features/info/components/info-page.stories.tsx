import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import InfoPage from "./info-page";

const meta = {
  title: "Info/Page",
  component: InfoPage,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The shell of every info page (/tentang, /kontak, /faq, /pengiriman, /pengembalian, /syarat-ketentuan, /kebijakan-privasi): the measuring ruler, the heading with one gold italic word, the lede, and the date of the last update on policy pages. The page's own content goes in as children.",
      },
    },
  },
  args: {
    title: (
      <>
        Pengiriman dan{" "}
        <em className="font-light text-gold-accent-soft">ongkir</em>.
      </>
    ),
    lede: "Setiap pesanan disiapkan setelah pembayaran diterima, lalu dikirim dari Karawang atau kamu ambil sendiri.",
    children: null,
  },
} satisfies Meta<typeof InfoPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithDate: Story = {
  args: { updated: "7 Desember 2026" },
};
