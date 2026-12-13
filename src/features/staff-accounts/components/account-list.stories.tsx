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
          "The body of /admin/akun (buyers) and /admin/akun/staf (staff): one row per account under thin rules. From 720px the rows line up as columns under muted titles: the name in semibold, the email, the number of orders (buyers, with how many are not finished) or the role (staff), and the day the account was made. Below 720px the email is a caption under the name, and on the staff page the role sits on the right of the name. Long names and emails wrap instead of pushing the page wider. A row is a button: it opens the account's panel in place. The row of the signed-in account says Akun kamu. After a new password is saved the panel closes and the row says what was saved.",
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
        <div className="max-w-5xl">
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

export const Phone: Story = {
  args: BuyerOpen.args,
  globals: { viewport: { value: "mobile2" } },
};
