import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  cancelledOrder,
  expiredOrder,
  paidOrder,
  readyForPickupOrder,
  shippedCodOrder,
  unpaidOrder,
} from "./order-fixtures";
import PaymentResult from "./payment-result";

const meta = {
  title: "Order/Payment Result",
  component: PaymentResult,
  parameters: {
    docs: {
      description: {
        component:
          "The body of /pembayaran, where DOKU sends the buyer back after paying. The page checks the payment with DOKU once (POST /orders/:id/pay/check), then reloads the order every 3 seconds for up to 2 minutes and again when the tab comes back. Paid: the thanks, the next step for delivery or pickup, and Konfirmasi ke WhatsApp toko with the order number and total already written. Still unpaid: Bayar sekarang, and Cek lagi once the 2 minutes are over. Expired or cancelled: said as it is, with a way back to the collection. The WhatsApp button only shows when NEXT_PUBLIC_WHATSAPP_NUMBER is set.",
      },
    },
  },
  args: {
    order: unpaidOrder,
    onCheckAgain: () => {},
    onPayAgain: () => {},
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-2xl px-5">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PaymentResult>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Waiting: Story = { args: { waiting: true } };

export const NotConfirmedYet: Story = {
  args: { waiting: false },
  parameters: {
    docs: {
      description: {
        story:
          "After 2 minutes without a payment: Cek lagi asks DOKU again and restarts the 2 minutes.",
      },
    },
  },
};

export const CheckFailed: Story = {
  args: {
    waiting: true,
    errorMessage:
      "Pembayaran online sedang tidak tersedia. Hubungi toko lewat WhatsApp.",
  },
};

export const Paid: Story = { args: { order: paidOrder } };

export const PaidPickup: Story = {
  args: { order: { ...readyForPickupOrder, status: "PAID" } },
};

export const AlreadyShipped: Story = {
  args: { order: shippedCodOrder },
  parameters: {
    docs: {
      description: {
        story:
          "Opened again later: the payment is confirmed and the current status is named, without the WhatsApp confirmation.",
      },
    },
  },
};

export const Expired: Story = { args: { order: expiredOrder } };

export const Cancelled: Story = { args: { order: cancelledOrder } };
