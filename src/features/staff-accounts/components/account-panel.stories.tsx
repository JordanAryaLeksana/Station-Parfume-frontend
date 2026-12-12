import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  adminAccount,
  buyerGoogle,
  buyerNew,
  buyerWithOrders,
  ownerAccount,
} from "./account-fixtures";
import AccountPanel from "./account-panel";

const meta = {
  title: "Staff/Account Panel",
  component: AccountPanel,
  parameters: {
    docs: {
      description: {
        component:
          "What opens under an account's row: when it registered, how it signs in and, for a buyer, how many orders it has. Under that, or beside it from 1180px, two actions. Buat kata sandi baru opens the password form in place; an account that signs in with Google has no password, so it gets a sentence instead of the button. Hapus akun asks first, in place, without an overlay: the question repeats the email, the list says what is erased, what stays and that it cannot be undone, and an account with unfinished orders gets one more sentence. The owner's account shows only the facts.",
      },
    },
  },
  args: {
    account: buyerWithOrders,
    onPassword: () => {},
    onDelete: () => {},
  },
  decorators: [
    (Story) => (
      <div className="w-256 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AccountPanel>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Buyer: Story = {};

export const BuyerWithoutOrders: Story = { args: { account: buyerNew } };

export const GoogleBuyer: Story = { args: { account: buyerGoogle } };

export const PasswordFormOpen: Story = { args: { open: "password" } };

export const PasswordSaving: Story = {
  args: { open: "password", saving: "password" },
};

export const PasswordFailed: Story = {
  args: {
    open: "password",
    error: {
      action: "password",
      message: "Sesi kamu habis. Silakan masuk lagi.",
    },
  },
};

export const AskingBeforeDeleting: Story = { args: { open: "delete" } };

export const AskingBeforeDeletingWithoutOpenOrders: Story = {
  args: { account: buyerNew, open: "delete" },
};

export const Deleting: Story = {
  args: { open: "delete", saving: "delete" },
};

export const DeleteFailed: Story = {
  args: {
    open: "delete",
    error: {
      action: "delete",
      message:
        "Tidak bisa terhubung ke server. Periksa koneksi lalu coba lagi.",
    },
  },
};

export const AskingBeforeDeletingStaff: Story = {
  args: { account: adminAccount, open: "delete" },
};

export const Owner: Story = {
  args: { account: ownerAccount, locked: true },
};
