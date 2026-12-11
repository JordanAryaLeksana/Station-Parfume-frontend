import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import ProductCard from "./product-card";
import {
  alRehab,
  bacaratExclusive,
  botolSpray,
  bvlgariAqua,
  diorSauvage,
  kasturiKijang,
} from "./product-fixtures";

const meta = {
  title: "Catalog/Product Card",
  component: ProductCard,
  argTypes: {
    product: {
      control: "object",
      description: "One product from GET /products (ProductCard in types.ts).",
    },
    headingLevel: {
      control: "inline-radio",
      options: [2, 3],
      description:
        "2 when the cards sit right under the page title (/koleksi), 3 under a section heading.",
    },
    eager: {
      control: "boolean",
      description: "Load the photo right away, for cards on screen at load.",
    },
  },
  // The card fills its grid column; 292px is one column on desktop.
  decorators: [
    (Story) => (
      <div className="w-73">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProductCard>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A Regular perfume. The photo is its own poster, with its name above the
 * bottles. Hover the card: the photo switches to the bottle close-up and the
 * mat lifts. Tab to it for the same effect plus a focus ring. */
export const Regular: Story = { args: { product: kasturiKijang } };

/** A perfume with `inspired_by` and a photo of that perfume: the plate at the
 * bottom left of the photo shows that perfume's bottle beside "Inspired by"
 * and its name, like the corner of the owner's posters. It stays on top when
 * the photo switches on hover. */
export const InspiredBy: Story = { args: { product: diorSauvage } };

/** No photo of the other perfume yet (`getInspiredPhoto` has no file for this
 * slug): the plate shows the text only. */
export const InspiredByTextOnly: Story = { args: { product: bvlgariAqua } };

/** An Exclusive perfume: "Exclusive" on the mat, across from the atelier
 * number. A Regular perfume has the same name, so the link also says
 * "Exclusive" to screen readers. Its `inspired_by` is the longest in the
 * catalog. */
export const Exclusive: Story = { args: { product: bacaratExclusive } };

/** A general product, out of stock, with one price. Its photo is the
 * product's own (`public/products/general`), and it has no close-up, so
 * nothing switches on hover. */
export const GeneralOutOfStock: Story = { args: { product: botolSpray } };

/** A product without a photo yet: the cream tile with the category name over
 * the measuring ruler. */
export const NoPhoto: Story = {
  args: {
    product: {
      ...botolSpray,
      id: 299,
      name: "Produk baru",
      slug: "produk-baru",
      in_stock: true,
    },
  },
};

export const NewPerfume: Story = {
  args: {
    product: {
      ...kasturiKijang,
      id: 298,
      name: "Melati Putih",
      slug: "melati-putih",
      note_primary: "floral",
      note_secondary: "fresh",
      scents: ["Melati Putih"],
    },
  },
};

/** The longest name in the catalog. */
export const LongName: Story = { args: { product: alRehab } };

/** One column of the two-column grid on a 360px phone. "Exclusive" and the
 * number still share one line; the gold diamond hides for lack of room. The
 * "Inspired by" plate drops to 11px and wraps to three lines at most, and the
 * other perfume's bottle stands on top of it instead of beside it. */
export const Phone: Story = {
  args: { product: bacaratExclusive },
  decorators: [
    (Story) => (
      <div className="w-38">
        <Story />
      </div>
    ),
  ],
};

/** The same phone column without a photo of the other perfume. */
export const PhoneTextOnly: Story = {
  args: { product: bvlgariAqua },
  decorators: Phone.decorators,
};
