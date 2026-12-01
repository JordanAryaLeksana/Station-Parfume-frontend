import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import CopyButton from "./copy-button";

const meta = {
  title: "Shared/Copy Button",
  component: CopyButton,
  parameters: {
    docs: {
      description: {
        component:
          "A small line button that copies a value to the clipboard: a tracking number on the order page, or a delivery address on the staff page. It reads Tersalin for 2 seconds after copying. When the browser refuses (an old browser, or a page that is not https), it says so and asks to copy by hand. Give it an aria-label that names what it copies when the label alone is just Salin.",
      },
    },
  },
  args: {
    value: "JP1234567890",
    ariaLabel: "Salin nomor resi JP1234567890",
  },
} satisfies Meta<typeof CopyButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Address: Story = {
  args: {
    value:
      "Pilot\n081234567890\nJl. Kertabumi No. 12, Telukjambe Timur, Kab. Karawang, Jawa Barat, 41361",
    label: "Salin alamat",
    ariaLabel: undefined,
  },
};
