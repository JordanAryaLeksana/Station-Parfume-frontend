import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import PasswordForm from "./password-form";

const meta = {
  title: "Staff/Password Form",
  component: PasswordForm,
  parameters: {
    docs: {
      description: {
        component:
          "The form behind Buat kata sandi baru in an account's panel at /admin/akun. Staff type the new password and pass it on to the account's owner themselves, so the field shows what is typed: a hidden field would only make a wrong password more likely, and the browser must not offer to save it as the staff member's own. Saving ends every session of that account.",
      },
    },
  },
  args: {
    name: "Rani Pembeli",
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
} satisfies Meta<typeof PasswordForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Saving: Story = { args: { pending: true } };

export const Failed: Story = {
  args: {
    errorMessage: "Kata sandi gagal disimpan. Coba lagi.",
  },
};
