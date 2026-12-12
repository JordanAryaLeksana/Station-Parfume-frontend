import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { BagEmpty } from "./bag-view";

const meta = {
  title: "Cart/Bag Empty",
  component: BagEmpty,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The empty bag at /tas, in the pattern of the empty result on /koleksi: one sentence with a gold italic word, one line of help, then the ways out: the collection (primary), the aroma explorer on the home page, and Tanya peracik on WhatsApp when the shop's number is set. Checkout moves the bag into the order, so a buyer who has ordered before gets one more line that points to Pesanan saya, or to the payment of an order still waiting for it.",
      },
    },
  },
  args: {
    unpaidOrderNo: null,
    hasOrders: false,
    whatsappHref:
      "https://wa.me/6281234567890?text=Halo%20Station%20Parfume%2C%20saya%20mau%20tanya%20soal%20wangi.",
  },
  decorators: [
    (Story) => (
      <div className="px-5 pt-24 pb-10 min-[980px]:px-10">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof BagEmpty>;

export default meta;

type Story = StoryObj<typeof meta>;

export const FirstVisit: Story = {};

export const AfterCheckout: Story = {
  args: { hasOrders: true },
};

export const PaymentWaiting: Story = {
  args: { unpaidOrderNo: "SP261130A1B2C3D4", hasOrders: true },
};

export const WithoutWhatsApp: Story = {
  args: { whatsappHref: null },
};

export const Phone: Story = {
  args: { hasOrders: true },
  globals: { viewport: { value: "mobile2" } },
};
