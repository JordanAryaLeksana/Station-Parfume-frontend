import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import NewStaffForm from "./new-staff-form";

const meta = {
  title: "Staff/New Staff Form",
  component: NewStaffForm,
  parameters: {
    docs: {
      description: {
        component:
          "The form behind Tambah admin at /admin/akun/staf, which only the owner sees: name, email and a first password. The password field shows what is typed, because the owner passes it on to the new admin. An email that another account already uses comes back as a sentence under the fields.",
      },
    },
  },
  args: {
    onSubmit: () => {},
    onClose: () => {},
  },
  decorators: [
    (Story) => (
      <div className="w-192 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof NewStaffForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Saving: Story = { args: { pending: true } };

export const EmailTaken: Story = {
  args: { errorMessage: "Email itu sudah dipakai akun lain." },
};
