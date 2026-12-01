import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Field, FieldError, FieldLabel } from "./field";
import { NativeSelect } from "./native-select";

const PROVINCES = [
  "DKI Jakarta",
  "Jawa Barat",
  "Jawa Tengah",
  "Jawa Timur",
  "Papua",
];

const meta = {
  title: "Components/Native Select",
  component: NativeSelect,
  parameters: {
    docs: {
      description: {
        component:
          "The browser's own select, styled like Input (48px, sharp, white on light pages) with a chevron. It suits long lists such as the 38 provinces: phones open their own picker, typing a letter jumps to it, and forms and screen readers work without extra code. A first option with an empty value is the placeholder; while it is selected the text is muted.",
      },
    },
  },
  args: {
    "aria-label": "Provinsi",
    defaultValue: "",
  },
  render: (args) => (
    <NativeSelect {...args}>
      <option value="" disabled>
        Pilih provinsi
      </option>
      {PROVINCES.map((province) => (
        <option key={province} value={province}>
          {province}
        </option>
      ))}
    </NativeSelect>
  ),
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof NativeSelect>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Placeholder: Story = {};

export const Selected: Story = {
  args: { defaultValue: "Jawa Barat" },
};

export const Invalid: Story = {
  render: (args) => (
    <Field data-invalid>
      <FieldLabel htmlFor="select-story-invalid">Provinsi</FieldLabel>
      <NativeSelect
        {...args}
        id="select-story-invalid"
        aria-label={undefined}
        aria-invalid
        aria-describedby="select-story-invalid-error"
      >
        <option value="" disabled>
          Pilih provinsi
        </option>
        {PROVINCES.map((province) => (
          <option key={province} value={province}>
            {province}
          </option>
        ))}
      </NativeSelect>
      <FieldError id="select-story-invalid-error">
        Pilih provinsi tujuan.
      </FieldError>
    </Field>
  ),
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "Jawa Barat" },
};
