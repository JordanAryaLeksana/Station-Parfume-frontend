import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { areasFor } from "./roles";
import { StaffNavList } from "./staff-nav";

const meta = {
  title: "Staff/Staff Nav",
  component: StaffNavList,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The menu above every /admin page: one link per area the signed-in account may open, in label text under a thin rule, the current area with a 2px gold underline. It is written in the uppercase label voice of the site header so it reads as navigation, apart from the status tabs of the orders page. The list of areas and who may open each lives in features/auth/roles.ts. An account with a single area gets no menu, because one link leads nowhere new. The server still decides what an account may do; the menu only hides what would be refused.",
      },
    },
  },
  args: {
    areas: areasFor("owner"),
    pathname: "/admin/stok",
  },
} satisfies Meta<typeof StaffNavList>;

export default meta;

type Story = StoryObj<typeof meta>;

export const OnStock: Story = {};

export const OnOrders: Story = { args: { pathname: "/admin/pesanan" } };

export const InsideAnOrder: Story = {
  args: { pathname: "/admin/pesanan/SP-261130-A1B2C3" },
  parameters: {
    docs: {
      description: {
        story:
          "On a page inside an area, the area stays underlined and is marked aria-current=true instead of page.",
      },
    },
  },
};

export const BeforeThePageKnowsWhereItIs: Story = {
  args: { pathname: null },
  parameters: {
    docs: {
      description: {
        story:
          "What the server sends for an order page before the browser fills in the address: every area, none underlined.",
      },
    },
  },
};
