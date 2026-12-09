import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  adminAccount,
  buyerGoogle,
  buyers,
  buyerWithOrders,
  staffAccounts,
} from "./account-fixtures";
import AccountList from "./account-list";
import AccountPanel from "./account-panel";

const meta = {
  title: "Staff/Account List",
  component: AccountList,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The body of /admin/akun (buyers) and /admin/akun/staf (staff): one row per account under thin rules, the name in semibold and the email as a caption. Long names and emails wrap instead of pushing the page wider. A row is a button: it opens the account's panel in place. On the staff page each row also says the role, and the row of the signed-in account says Akun kamu. After a new password is saved the panel closes and the row says what was saved.",
      },
    },
  },
  args: {
    accounts: buyers,
    onToggle: () => {},
  },
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-330 px-5 pb-16 min-[980px]:px-10">
        <div className="max-w-3xl">
          <Story />
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof AccountList>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Buyers: Story = {};

export const BuyerOpen: Story = {
  args: {
    openId: buyerWithOrders.id,
    panel: (
      <AccountPanel
        account={buyerWithOrders}
        onPassword={() => {}}
        onDelete={() => {}}
      />
    ),
  },
};

export const GoogleBuyerOpen: Story = {
  args: {
    openId: buyerGoogle.id,
    panel: (
      <AccountPanel
        account={buyerGoogle}
        onPassword={() => {}}
        onDelete={() => {}}
      />
    ),
  },
};

export const PasswordSaved: Story = {
  args: {
    done: {
      accountId: buyerWithOrders.id,
      text: "Tersimpan. Kata sandi Rani Pembeli sudah diganti, dan akunnya keluar dari semua perangkat.",
    },
  },
};

export const Staff: Story = {
  args: {
    accounts: staffAccounts,
    showRole: true,
    currentUserId: "1",
  },
};

export const StaffOpen: Story = {
  args: {
    accounts: staffAccounts,
    showRole: true,
    currentUserId: "1",
    openId: adminAccount.id,
    panel: (
      <AccountPanel
        account={adminAccount}
        onPassword={() => {}}
        onDelete={() => {}}
      />
    ),
  },
};
