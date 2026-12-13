import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { FormBox, FormButtons } from "./form-box";

const meta = {
  title: "Shared/Form Box",
  component: FormBox,
  parameters: {
    docs: {
      description: {
        component:
          "The box a staff form opens in, right under the button or row that opened it: a thin border on the card surface, a title, one line that says what saving will do, then the form. There is no overlay, so the page behind stays readable on a phone. FormButtons is its closing row: the submit button (it reads Menyimpan… while saving) and a ghost Tutup button. A form that is always open on its own page, like the rates of a perfume at /admin/produk/[id], has no Tutup. The order actions at /admin/pesanan and the stock form at /admin/stok both use it.",
      },
    },
  },
  args: {
    title: "Paket kembali ke toko",
    description:
      "Pakai ini kalau paket tidak sampai dan kembali, misalnya pembeli menolak membayar ongkir COD.",
    children: null,
  },
  decorators: [
    (Story) => (
      <div className="w-160 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FormBox>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <FormBox {...args}>
      <form onSubmit={(event) => event.preventDefault()}>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="form-box-story-note">
              Catatan untuk riwayat
            </FieldLabel>
            <Input id="form-box-story-note" placeholder="Contoh: COD ditolak" />
          </Field>
          <FormButtons
            pending={false}
            submitLabel="Tandai paket kembali"
            onClose={() => {}}
          />
        </FieldGroup>
      </form>
    </FormBox>
  ),
};

export const Saving: Story = {
  render: (args) => (
    <FormBox {...args}>
      <form onSubmit={(event) => event.preventDefault()}>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="form-box-story-saving">
              Catatan untuk riwayat
            </FieldLabel>
            <Input
              id="form-box-story-saving"
              defaultValue="COD ditolak, pembeli tidak mau bayar ongkir"
            />
          </Field>
          <FormButtons
            pending
            submitLabel="Tandai paket kembali"
            onClose={() => {}}
          />
        </FieldGroup>
      </form>
    </FormBox>
  ),
};

export const AlwaysOpen: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Without onClose there is no Tutup: the form belongs to its page and stays open after saving.",
      },
    },
  },
  args: {
    title: "Tarif per ml Kasturi Kijang",
    description:
      "Harga tiap ukuran dihitung dari tarif × ml + harga botol. Website mengikuti begitu disimpan.",
  },
  render: (args) => (
    <FormBox {...args}>
      <form onSubmit={(event) => event.preventDefault()}>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="form-box-story-rate">
              Murni (EDP), Rp per ml
            </FieldLabel>
            <Input id="form-box-story-rate" defaultValue="2500" />
          </Field>
          <FormButtons pending={false} submitLabel="Simpan tarif" />
        </FieldGroup>
      </form>
    </FormBox>
  ),
};
