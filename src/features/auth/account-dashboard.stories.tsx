import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  completedOrder,
  shippedCodOrder,
  unpaidOrder,
} from "@/features/order/components/order-fixtures";

import { AccountDashboard } from "./account-view";

const meta = {
  title: "Account/Account Dashboard",
  component: AccountDashboard,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The /akun page, where signing in lands when no other page is waiting. It greets the buyer by name and says which email is signed in, then shows one next step in a bordered card with the page's only primary button: staff with paid orders waiting go to Pesanan masuk, an unpaid order goes to its payment, a filled bag goes to checkout, and an empty bag goes to the collection. Under it the latest order, unless the card already names it. The menu on the right (under the content on phones) keeps the bag, the orders, Pesanan masuk for staff, the collection, the aroma explorer on the home page, and Keluar. The page around it (AccountView) loads the session, the bag, the orders and the staff counts; while they load or when they fail, the card makes room for one line and the menu shows no counts.",
      },
    },
  },
  args: {
    name: "Rina Pratama",
    email: "rina@example.com",
    staff: false,
    summary: {
      state: "ready",
      bagCount: 0,
      bagTotal: 0,
      orders: [],
      waiting: 0,
    },
    loggingOut: false,
    onLogout: () => {},
  },
  decorators: [
    (Story) => (
      <div className="px-5 pt-24 pb-10 min-[980px]:px-10">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AccountDashboard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const NewBuyer: Story = {};

export const BagWaiting: Story = {
  args: {
    summary: {
      state: "ready",
      bagCount: 3,
      bagTotal: 355000,
      orders: [completedOrder],
      waiting: 0,
    },
  },
};

export const PaymentWaiting: Story = {
  args: {
    summary: {
      state: "ready",
      bagCount: 1,
      bagTotal: 100000,
      orders: [unpaidOrder, { ...completedOrder, id: 22 }],
      waiting: 0,
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "An unpaid order comes before the bag, because it expires. The card names the order, so it is not repeated under Pesanan terakhir.",
      },
    },
  },
};

export const OrderOnItsWay: Story = {
  args: {
    summary: {
      state: "ready",
      bagCount: 0,
      bagTotal: 0,
      orders: [shippedCodOrder, { ...completedOrder, id: 22 }],
      waiting: 0,
    },
  },
};

export const Staff: Story = {
  args: {
    name: "Ibu Pemilik",
    email: "pemilik@example.com",
    staff: true,
    summary: {
      state: "ready",
      bagCount: 0,
      bagTotal: 0,
      orders: [],
      waiting: 3,
    },
  },
};

export const Loading: Story = {
  args: { summary: { state: "loading" } },
};

export const Failed: Story = {
  args: { summary: { state: "failed" } },
};

export const Phone: Story = {
  args: BagWaiting.args,
  globals: { viewport: { value: "mobile2" } },
};
