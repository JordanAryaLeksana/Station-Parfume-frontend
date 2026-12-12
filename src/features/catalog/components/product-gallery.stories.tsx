import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { galleryPhotos } from "@/features/catalog/gallery";
import { getInspiredPhoto } from "@/features/catalog/product-photos";

import ProductGallery from "./product-gallery";
import {
  bacaratExclusiveDetail,
  botolSprayDetail,
  kasturiKijangDetail,
} from "./product-detail-fixtures";

const meta = {
  title: "Catalog/Product Gallery",
  component: ProductGallery,
  argTypes: {
    photos: {
      control: "object",
      description:
        "From galleryPhotos(product) in gallery.ts: the poster with the perfume's name, the shop's bottle with its label (when getBottlePhoto(slug) in product-photos.ts has one), the close-up, the aroma. A general product has one photo of its own.",
    },
    fallback: {
      control: "text",
      description: "Text on the cream tile when there is no photo yet.",
    },
    inspiredBy: {
      control: "text",
      description:
        "The product's inspired_by: shown on a plate at the bottom left of the photo.",
    },
    inspiredPhoto: {
      control: "text",
      description:
        "A photo of that perfume for the plate, from getInspiredPhoto(slug) in product-photos.ts.",
    },
  },
  // The gallery column of the product page: 688px on a 1280px screen, the
  // screen minus its margins on a phone. A fixed width, because the story is
  // centered and a percentage width would collapse.
  decorators: [
    (Story) => (
      <div className="w-172 max-w-[calc(100vw-2.5rem)]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProductGallery>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Three photos: the perfume's poster, the close-up and the Woody ingredients
 * (Oud has no photo yet, so the second aroma's is used). Click a thumbnail to
 * switch; with a mouse, the big photo zooms in where you point. */
export const WithAromaPhoto: Story = {
  args: {
    photos: galleryPhotos(kasturiKijangDetail),
    fallback: "Parfum & Wewangian",
  },
};

/** Sweet and Fresh have no ingredient photo yet, so two photos. */
export const WithoutAromaPhoto: Story = {
  args: {
    photos: galleryPhotos(bacaratExclusiveDetail),
    fallback: "Parfum & Wewangian",
  },
};

/** A perfume with `inspired_by` and a photo of the perfume it refers to: the
 * plate at the bottom left shows both. With a mouse, the plate fades out
 * while the photo is zoomed. */
export const InspiredBy: Story = {
  args: {
    photos: galleryPhotos(bacaratExclusiveDetail),
    fallback: "Parfum & Wewangian",
    inspiredBy: bacaratExclusiveDetail.inspired_by,
    inspiredPhoto: getInspiredPhoto(bacaratExclusiveDetail.slug),
  },
};

/** No photo of the other perfume yet: the plate shows the text only. */
export const InspiredByTextOnly: Story = {
  args: {
    photos: galleryPhotos(bacaratExclusiveDetail),
    fallback: "Parfum & Wewangian",
    inspiredBy: bacaratExclusiveDetail.inspired_by,
  },
};

export const WithShopBottle: Story = {
  args: {
    photos: galleryPhotos({
      ...kasturiKijangDetail,
      name: "Strawberry",
      slug: "strawberry",
      note_primary: "fruity",
      note_secondary: "sweet",
    }),
    fallback: "Parfum & Wewangian",
  },
};

export const NewPerfume: Story = {
  args: {
    photos: galleryPhotos({
      ...kasturiKijangDetail,
      name: "Melati Putih",
      slug: "melati-putih",
    }),
    fallback: "Parfum & Wewangian",
  },
};

/** A general product: one photo of its own (`public/products/general`), so
 * no thumbnails. */
export const GeneralProduct: Story = {
  args: {
    photos: galleryPhotos(botolSprayDetail),
    fallback: botolSprayDetail.category?.name ?? botolSprayDetail.name,
  },
};

/** A product with no photo yet: the cream tile, no thumbnails. */
export const NoPhoto: Story = {
  args: {
    photos: [],
    fallback: "Aksesoris Interior Mobil",
  },
};

/** On a phone the thumbnails sit in a row under the photo. */
export const Phone: Story = {
  args: WithAromaPhoto.args,
  globals: { viewport: { value: "mobile2" } },
};

/** The "Inspired by" plate on a phone. */
export const InspiredByPhone: Story = {
  args: InspiredBy.args,
  globals: { viewport: { value: "mobile2" } },
};
