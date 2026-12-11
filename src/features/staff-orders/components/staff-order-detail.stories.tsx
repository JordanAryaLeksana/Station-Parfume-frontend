import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { shippingInfoFixture } from "@/features/order/components/order-fixtures";

import {
  staffBuyerDeleted,
  staffDuplicatePayment,
  staffForCs,
  staffPaid,
  staffPaidForWarehouse,
  staffReadyForPickup,
  staffReturned,
  staffShipped,
  staffUnpaid,
} from "./staff-fixtures";
import StaffOrderDetail from "./staff-order-detail";

const meta = {
  title: "Staff/Staff Order Detail",
  component: StaffOrderDetail,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The body of /admin/pesanan/[no]. The buttons come from the order's `actions`, which the server works out from the staff member's role and the order's status, so a button never shows for something the server would refuse. Forms open in place under the buttons (no overlay) and close after saving. Under them: WhatsApp links with the message already written (the tracking number for a shipped parcel, ready for pickup), then delivery with Salin alamat, the items, every payment attempt, and the history with who did what. A double payment is flagged at the top.",
      },
    },
  },
  args: {
    order: staffPaid,
    shippingOptions: shippingInfoFixture.options,
    onAction: () => {},
    onOpenAction: () => {},
  },
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-330 px-5 pb-16 min-[980px]:px-10">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StaffOrderDetail>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Paid: Story = {};

export const PaidForWarehouse: Story = {
  args: { order: staffPaidForWarehouse },
  parameters: {
    docs: {
      description: {
        story:
          "The same order for a warehouse account: no refund, because only owner and admin record money.",
      },
    },
  },
};

export const ShipFormOpen: Story = { args: { openAction: "ship" } };

export const Saving: Story = {
  args: { openAction: "ship", pendingAction: "ship" },
};

export const Shipped: Story = {
  args: {
    order: staffShipped,
    doneMessage: "Tersimpan. Status sekarang: dikirim.",
  },
};

export const FixTrackingNumber: Story = {
  args: { order: staffShipped, openAction: "update_shipping" },
};

export const ReturnFormOpen: Story = {
  args: { order: staffShipped, openAction: "return" },
};

export const Returned: Story = { args: { order: staffReturned } };

export const ReshipFormOpen: Story = {
  args: { order: staffReturned, openAction: "ship" },
};

export const RefundFormOpen: Story = {
  args: { order: staffReturned, openAction: "refund" },
};

export const ReadyForPickup: Story = { args: { order: staffReadyForPickup } };

export const Unpaid: Story = {
  args: { order: staffUnpaid, openAction: "cancel" },
};

export const DuplicatePayment: Story = {
  args: { order: staffDuplicatePayment },
};

export const ReadOnlyForCs: Story = {
  args: { order: staffForCs, readOnly: true },
};

export const BuyerAccountDeleted: Story = {
  args: { order: staffBuyerDeleted },
  parameters: {
    docs: {
      description: {
        story:
          "The buyer's account was deleted at /admin/akun. The order keeps the recipient, the phone number and the address it was sent to; the account line says only Akun dihapus.",
      },
    },
  },
};

export const StaleAction: Story = {
  args: {
    order: staffShipped,
    errorMessage:
      "Status pesanan sudah berubah, jadi aksi ini tidak berlaku lagi. Data terbaru sudah dimuat.",
  },
};
