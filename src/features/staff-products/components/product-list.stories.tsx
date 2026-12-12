import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  kasturiRow,
  lavenderRow,
  melatiHiddenRow,
  melatiRow,
  staffPerfumeRows,
} from "./product-fixtures";
import ProductList from "./product-list";

const meta = {
  title: "Staff/Product List",
  component: ProductList,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The list of /admin/produk. From 720px it is a table: the perfume with, under it, why it is not on the website (hidden, a draft, or no rates yet); its rate per ml for each blend, right aligned so the amounts line up; and whether its oil is there, with Habis in gold when it has run out. Below 720px each perfume is a row with its rates as a caption, Bibit habis in gold, and an arrow. A row opens the perfume's own page at /admin/produk/[id], where the oil, the rates, the special prices and the texts are changed. In the table a click anywhere on the row does what the name does, which is the link a keyboard reaches. In selection mode (Ubah tarif banyak sekaligus) every row is a checkbox instead, and a bar that stays at the bottom counts the ticked perfumes.",
      },
    },
  },
  args: { rows: staffPerfumeRows },
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-330 px-5 pb-16 min-[980px]:px-10">
        <div className="max-w-4xl">
          <Story />
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof ProductList>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const HiddenPerfume: Story = {
  args: {
    rows: staffPerfumeRows.map((row) =>
      row.scent.id === melatiRow.scent.id ? melatiHiddenRow : row,
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          "A perfume added on the admin pages and then hidden. Its row says Disembunyikan dari website under the name.",
      },
    },
  },
};

export const Selecting: Story = {
  args: {
    selection: {
      ids: [kasturiRow.scent.id, lavenderRow.scent.id],
      onToggle: () => {},
      onContinue: () => {},
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Selection mode, under the form that changes many rates at once. Isi tarif baru in the bottom bar moves the focus to the first rate field of that form.",
      },
    },
  },
};

export const Phone: Story = {
  globals: { viewport: { value: "mobile2" } },
};

export const PhoneSelecting: Story = {
  args: Selecting.args,
  globals: { viewport: { value: "mobile2" } },
};
