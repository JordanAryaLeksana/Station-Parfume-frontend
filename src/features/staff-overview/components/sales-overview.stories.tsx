import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { addDays } from "../sales";
import type { SalesDay, SalesStats } from "../types";
import SalesOverview from "./sales-overview";

const TODAY = "2026-12-12";

function salesStats(
  period: number,
  scale = 1,
  refunds: Record<number, number> = {},
): SalesStats {
  const total = period * 2;
  const days: SalesDay[] = Array.from({ length: total }, (_, index) => {
    const wave = (index * 37 + 11) % 9;
    const orders = wave < 2 ? 0 : Math.round((wave - 1) * scale);
    const gross = orders * (62_000 + ((index * 13_500) % 48_000));
    const refund = refunds[total - 1 - index] ?? 0;

    return {
      date: addDays(TODAY, index - total + 1),
      orders,
      gross,
      refunds: refund,
      net: gross - refund,
    };
  });

  return {
    from: days[0].date,
    to: TODAY,
    days,
    total: days.reduce(
      (sum, day) => ({
        orders: sum.orders + day.orders,
        gross: sum.gross + day.gross,
        refunds: sum.refunds + day.refunds,
        net: sum.net + day.net,
      }),
      { orders: 0, gross: 0, refunds: 0, net: 0 },
    ),
  };
}

const meta = {
  title: "Staff/Overview/Sales",
  component: SalesOverview,
  parameters: {
    docs: {
      description: {
        component:
          "On Ringkasan, for owner and admin: what the shop sold. Three ranges (7, 30, 90 days) sit beside the heading. A sentence gives the net amount and the number of paid orders in the range, then compares it with the range before it. Under it, one gold column per day, net amount, on a hairline grid with compact Rupiah ticks; a day without sales has no column. Hovering a day, or focusing the chart and moving with the arrow keys, shows that day's amount, its orders and any refund; a screen reader hears the same. The note under the chart says how it is counted: paid orders on the day of payment (WIB), minus refunds on the day of the refund, without shipping. Lihat angka per hari opens the same numbers as a table, newest first. While another range loads, the old one stays at lower opacity. Example figures only.",
      },
    },
  },
  args: {
    period: 30,
    stats: salesStats(30),
    onPeriod: () => {},
  },
  decorators: [
    (Story) => (
      <div className="w-240 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SalesOverview>;

export default meta;

type Story = StoryObj<typeof meta>;

export const ThirtyDays: Story = {};

export const SevenDays: Story = {
  args: { period: 7, stats: salesStats(7) },
};

export const NinetyDays: Story = {
  args: { period: 90, stats: salesStats(90, 1.4) },
};

export const WithRefunds: Story = {
  args: { stats: salesStats(30, 1, { 3: 180_000, 12: 900_000 }) },
  parameters: {
    docs: {
      description: {
        story:
          "Two refunds. One day lost more to a refund than it sold, so its column goes below the zero line, and the sentence says the amount is net of refunds.",
      },
    },
  },
};

export const NoSalesYet: Story = {
  args: { stats: salesStats(30, 0) },
};

export const Loading: Story = {
  args: { stats: null },
};

export const Refreshing: Story = {
  args: { refreshing: true },
};

export const Failed: Story = {
  args: { stats: null, failed: true, onRetry: () => {} },
};

export const Phone: Story = {
  globals: { viewport: { value: "mobile2" } },
};
