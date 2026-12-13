import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "@/components/ui/button";

import StaffPage from "./staff-page";
import Typography from "./typography";

const meta = {
  title: "Shared/Staff Page",
  component: StaffPage,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The page area of every /admin page, inside the admin menu: a column at most 72rem wide, the page title as the h1 in title text (the only serif on the page), the page's own buttons on the right of the title, and the page itself under it. A page inside an area adds a link back to it above the title.",
      },
    },
  },
  args: {
    title: "Stok",
    children: (
      <Typography variant="body" className="mt-4 text-muted-foreground">
        Stok dihitung untuk barang jadi, seperti botol dan parfum mobil. Parfum
        diracik setelah dipesan, jadi tidak punya angka stok.
      </Typography>
    ),
  },
} satisfies Meta<typeof StaffPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithActions: Story = {
  args: {
    title: "Produk",
    actions: (
      <Button variant="line" className="h-12 px-5">
        Tambah parfum
      </Button>
    ),
  },
};

export const InsideAnArea: Story = {
  args: {
    title: undefined,
    back: { href: "/admin/pesanan", label: "Pesanan masuk" },
    children: (
      <Typography as="h1" variant="title" className="tabular-nums">
        Pesanan SP261130A1B2C3
      </Typography>
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          "An order page: the link back to the list, then the page's own title.",
      },
    },
  },
};
