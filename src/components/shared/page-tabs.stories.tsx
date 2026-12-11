import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import PageTabs from "./page-tabs";

const meta = {
  title: "Shared/Page Tabs",
  component: PageTabs,
  parameters: {
    docs: {
      description: {
        component:
          "The parts of one staff area, under the page title: links in sentence case under a thin rule, the current one with a 2px primary underline, in the style of the status tabs of the staff orders. Each tab is a page of its own, so the address says where you are. The product area (Parfum, Barang jadi) and the account area (Pembeli, Staf) use it.",
      },
    },
  },
  args: {
    label: "Jenis produk",
    tabs: [
      { href: "/admin/produk", label: "Parfum" },
      { href: "/admin/produk/barang", label: "Barang jadi" },
    ],
    current: "/admin/produk",
  },
} satisfies Meta<typeof PageTabs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const First: Story = {};

export const Second: Story = {
  args: { current: "/admin/produk/barang" },
};

export const Accounts: Story = {
  args: {
    label: "Jenis akun",
    tabs: [
      { href: "/admin/akun", label: "Pembeli" },
      { href: "/admin/akun/staf", label: "Staf" },
    ],
    current: "/admin/akun/staf",
  },
};
