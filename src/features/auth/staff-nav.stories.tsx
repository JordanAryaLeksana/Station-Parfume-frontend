import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import Typography from "@/components/shared/typography";

import { areasFor } from "./roles";
import { StaffNavView } from "./staff-nav";

const meta = {
  title: "Staff/Staff Nav",
  component: StaffNavView,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The frame of every /admin page, in Deep Ink in both modes so the admin never looks like a shop page. From 980px it is a menu on the left: the logo (to Ringkasan), the measuring ruler, a search for orders, one link per area the account may open, then Lihat toko (a new tab), the name and role, the mode toggle and Keluar. Below 980px it is a bar on top (logo, search, account menu in a sheet) and a bar of the same links at the bottom. The current area has a gold icon and a short gold tick; Pesanan carries the number of paid orders waiting. The order search is left out on the order list, which has its own. The areas and who may open each live in features/auth/roles.ts; the server still decides what an account may do.",
      },
    },
  },
  args: {
    areas: areasFor("owner"),
    pathname: "/admin",
    user: { name: "Pemilik Toko", role: "owner" },
    waiting: 3,
  },
  decorators: [
    (Story) => (
      <div className="flex min-h-dvh flex-col pb-16 min-[980px]:grid min-[980px]:grid-cols-[15rem_minmax(0,1fr)] min-[980px]:pb-0">
        <Story />
        <div className="px-5 pt-6 min-[980px]:px-10 min-[980px]:pt-10">
          <Typography as="h1" variant="title">
            Ringkasan
          </Typography>
          <Typography variant="body" className="mt-2 text-muted-foreground">
            The page sits here, beside the menu or between the two bars.
          </Typography>
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof StaffNavView>;

export default meta;

type Story = StoryObj<typeof meta>;

export const OnTheOverview: Story = {};

export const InsideAnOrder: Story = {
  args: { pathname: "/admin/pesanan/SP261130A1B2C3" },
  parameters: {
    docs: {
      description: {
        story:
          "On a page inside an area the area stays marked, with aria-current=true instead of page.",
      },
    },
  },
};

export const OnTheOrderList: Story = {
  args: { pathname: "/admin/pesanan", waiting: 0 },
  parameters: {
    docs: {
      description: {
        story:
          "The order list has its own search, so the menu leaves its search out there. With nothing waiting, Pesanan has no number.",
      },
    },
  },
};

export const WarehouseAccount: Story = {
  args: {
    areas: areasFor("warehouse"),
    user: { name: "Gudang Toko", role: "warehouse" },
  },
  parameters: {
    docs: {
      description: {
        story:
          "An account the backend gives the warehouse role sees only Ringkasan and Pesanan. The website itself only offers owner and admin.",
      },
    },
  },
};

export const BeforeTheSessionLoads: Story = {
  args: { pathname: null, user: null, waiting: 0 },
  parameters: {
    docs: {
      description: {
        story:
          "What the server sends before the browser knows the address and the account: every area, none marked, and grey bars for the name.",
      },
    },
  },
};

export const Phone: Story = {
  globals: { viewport: { value: "mobile2" } },
};
