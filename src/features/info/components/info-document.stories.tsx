import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import InfoDocument from "./info-document";
import InfoFacts from "./info-facts";

const meta = {
  title: "Info/Document",
  component: InfoDocument,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "The reading layout of the policy pages and the FAQ. The contents list links to every section; from 980px it is a sticky rail on the left, drawn as a measuring scale with one gold tick per section. Each section has its heading and a body of plain paragraphs, lists, links and strong text, which the layout styles.",
      },
    },
  },
  args: {
    sections: [
      {
        id: "pilihan",
        title: "Pilihan cara terima",
        body: (
          <>
            <p>
              Cara terima kamu pilih saat checkout. Pilihan kurir muncul setelah
              provinsi dan kota tujuan diisi.
            </p>
            <InfoFacts
              items={[
                { term: "Wilayah", value: "Kabupaten Karawang" },
                { term: "Ongkir", value: "Gratis" },
              ]}
            />
          </>
        ),
      },
      {
        id: "ongkir",
        title: "Ongkir yang dibayar ke kurir",
        body: (
          <>
            <p>
              Website ini hanya menagih <strong>harga barang</strong>. Perkiraan
              ongkir bisa dicek di <a href="#ongkir">situs kurir</a>.
            </p>
            <ul>
              <li>Siapkan uang tunainya saat paket datang.</li>
              <li>Paket yang ditolak kembali ke toko.</li>
            </ul>
          </>
        ),
      },
      {
        id: "lacak",
        title: "Melacak pesanan",
        body: (
          <ol>
            <li>Pembayaran diterima.</li>
            <li>Sedang dikemas.</li>
            <li>Dikirim.</li>
          </ol>
        ),
      },
    ],
  },
} satisfies Meta<typeof InfoDocument>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
