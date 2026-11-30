import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Checkbox } from "./checkbox";
import { Field, FieldContent, FieldError, FieldLabel } from "./field";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  parameters: {
    docs: {
      description: {
        component:
          "A real <input type=\"checkbox\"> drawn as a sharp 20px square: a thin line on the card surface, filled with the mode's primary color (Night Ink in Gading, gold in Noir) with a check mark when ticked. The input lies invisibly over the square, so clicking the square or its label, pressing Space, and React Hook Form's register all work as with a plain checkbox. Give it an id and a FieldLabel. For a long label, align the row to the top.",
      },
    },
  },
  render: (args) => (
    <Field orientation="horizontal" className="items-start">
      <Checkbox {...args} id="checkbox-story" className="mt-0.5" />
      <FieldLabel htmlFor="checkbox-story" className="font-normal">
        Saya setuju ongkir dibayar tunai ke kurir saat paket tiba.
      </FieldLabel>
    </Field>
  ),
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Checkbox>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Checked: Story = {
  args: { defaultChecked: true },
};

export const Invalid: Story = {
  render: (args) => (
    <Field orientation="horizontal" className="items-start" data-invalid>
      <Checkbox
        {...args}
        id="checkbox-story-invalid"
        className="mt-0.5"
        aria-invalid
        aria-describedby="checkbox-story-invalid-error"
      />
      <FieldContent>
        <FieldLabel htmlFor="checkbox-story-invalid" className="font-normal">
          Saya setuju ongkir dibayar tunai ke kurir saat paket tiba.
        </FieldLabel>
        <FieldError id="checkbox-story-invalid-error">
          Centang dulu untuk memakai J&T atau JNE.
        </FieldError>
      </FieldContent>
    </Field>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
};
