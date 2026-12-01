import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Field, FieldDescription, FieldError, FieldLabel } from "./field";
import { Textarea } from "./textarea";

const meta = {
  title: "Components/Textarea",
  component: Textarea,
  parameters: {
    docs: {
      description: {
        component:
          "A multi-line text field that looks like Input: white on light pages, a thin border, sharp corners, and 16px text on phones so the browser does not zoom. It is at least 96px tall and grows with its text in browsers that support field-sizing. Checkout uses it for the address and the note to the shop. On its own it needs an aria-label; in a form, put it in a Field.",
      },
    },
  },
  args: {
    "aria-label": "Alamat lengkap",
    placeholder: "Nama jalan, nomor rumah, RT/RW, kelurahan",
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Textarea>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Filled: Story = {
  args: {
    defaultValue:
      "Jl. Kertabumi No. 12, RT 03/RW 05, Kel. Karawang Kulon, dekat masjid besar",
  },
};

export const InField: Story = {
  render: (args) => (
    <Field>
      <FieldLabel htmlFor="textarea-story-note">Catatan untuk toko</FieldLabel>
      <Textarea
        {...args}
        id="textarea-story-note"
        aria-label={undefined}
        placeholder="Contoh: tolong dibungkus kado"
      />
      <FieldDescription>Boleh dikosongkan.</FieldDescription>
    </Field>
  ),
};

export const Invalid: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Mark the Field with data-invalid, the textarea with aria-invalid, and point aria-describedby at the error.",
      },
    },
  },
  render: (args) => (
    <Field data-invalid>
      <FieldLabel htmlFor="textarea-story-invalid">Alamat lengkap</FieldLabel>
      <Textarea
        {...args}
        id="textarea-story-invalid"
        aria-label={undefined}
        aria-invalid
        aria-describedby="textarea-story-invalid-error"
      />
      <FieldError id="textarea-story-invalid-error">
        Alamat wajib diisi.
      </FieldError>
    </Field>
  ),
};

export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: "Jl. Kertabumi No. 12",
  },
};
