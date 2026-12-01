import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import OrderDetail from "./order-detail";
import {
  cancelledOrder,
  completedOrder,
  expiredOrder,
  packingOrder,
  paidOrder,
  pickedUpOrder,
  readyForPickupOrder,
  refundedOrder,
  returnedOrder,
  shippedByShopOrder,
  shippedCodOrder,
  unpaidOrder,
} from "./order-fixtures";

const meta = {
  title: "Order/Order Detail",
  component: OrderDetail,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The body of /pesanan/[no]. The status panel says what is happening in the buyer's words (the same status reads differently for delivery and pickup), with Bayar sekarang and Batalkan pesanan while it is unpaid. Below it: how the order is received, the courier, the tracking number with Salin and a link to the courier's tracking page, the address, and the history from the order's timestamps. On the right: the items, the shipping cost wording, the total, how it was paid, and a WhatsApp link about this order. It renders from its props; the page passes the order and the pay and cancel actions.",
      },
    },
  },
  args: {
    order: unpaidOrder,
    onPay: () => {},
    onCancel: () => {},
  },
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-330 px-5 pb-16 min-[980px]:px-10">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof OrderDetail>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Unpaid: Story = {};

export const OpeningPayment: Story = {
  args: { paying: true },
};

export const PaymentFailed: Story = {
  args: {
    payError:
      "Pembayaran online sedang tidak tersedia. Hubungi toko lewat WhatsApp.",
  },
};

export const Paid: Story = { args: { order: paidOrder } };

export const Packing: Story = { args: { order: packingOrder } };

export const ShippedCod: Story = {
  args: { order: shippedCodOrder },
  parameters: {
    docs: {
      description: {
        story:
          "J&T with COD shipping: the tracking number can be copied, and the courier's tracking page opens in a new tab.",
      },
    },
  },
};

export const ShippedByShop: Story = { args: { order: shippedByShopOrder } };

export const Returned: Story = { args: { order: returnedOrder } };

export const Completed: Story = { args: { order: completedOrder } };

export const ReadyForPickup: Story = { args: { order: readyForPickupOrder } };

export const PickedUp: Story = { args: { order: pickedUpOrder } };

export const Cancelled: Story = { args: { order: cancelledOrder } };

export const Expired: Story = { args: { order: expiredOrder } };

export const Refunded: Story = { args: { order: refundedOrder } };
