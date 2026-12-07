import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  aignerBlackLine,
  cartOf,
  bacaratExclusiveLine,
} from "@/features/cart/components/cart-fixtures";

import CheckoutForm from "./checkout-form";
import { shippingInfoFixture } from "./order-fixtures";

const karawang = {
  recipientName: "Pilot",
  recipientPhone: "0812 3456 7890",
  province: "Jawa Barat",
  city: "Kab. Karawang",
  district: "Telukjambe Timur",
  postalCode: "41361",
  address: "Jl. Kertabumi No. 12, RT 03/RW 05, dekat masjid",
};

const meta = {
  title: "Order/Checkout Form",
  component: CheckoutForm,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The /checkout form. Recipient, how the order is received (sent or picked up), the address, then only the couriers that serve that province and city (the same rule the backend checks again), the COD consent for J&T and JNE, and a note. The summary on the right repeats the bag and the amount paid now: goods only, because shipping is free or paid to the courier. It renders from its props; the page passes the bag, GET /shipping/options and the function that places the order.",
      },
    },
  },
  args: {
    cart: cartOf([aignerBlackLine, bacaratExclusiveLine]),
    shipping: shippingInfoFixture,
    onSubmit: () => {},
  },
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-330 px-5 pb-16 min-[980px]:px-10">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CheckoutForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  args: { initialValues: { recipientName: "Pilot" } },
};

export const Karawang: Story = {
  args: { initialValues: karawang },
  parameters: {
    docs: {
      description: {
        story:
          "A Karawang address: J&T, JNE, and Diantar toko. Wahana does not serve Karawang.",
      },
    },
  },
};

export const Jakarta: Story = {
  args: {
    initialValues: {
      ...karawang,
      province: "DKI Jakarta",
      city: "Jakarta Selatan",
      courier: "wahana",
    },
  },
};

export const CodConsent: Story = {
  args: { initialValues: { ...karawang, courier: "jnt" } },
  parameters: {
    docs: {
      description: {
        story:
          "J&T and JNE ask for the consent: shipping is paid in cash to the courier, and the refused-parcel policy is written out.",
      },
    },
  },
};

export const OutsideJava: Story = {
  args: {
    initialValues: { ...karawang, province: "Papua", city: "Kota Jayapura" },
  },
};

export const Pickup: Story = {
  args: { initialValues: { ...karawang, deliveryMethod: "pickup" } },
};

export const Sending: Story = {
  args: {
    initialValues: { ...karawang, deliveryMethod: "pickup" },
    pending: true,
  },
};

export const ServerError: Story = {
  args: {
    initialValues: { ...karawang, deliveryMethod: "pickup" },
    errorMessage:
      "Total pesananmu berubah. Periksa lagi ringkasannya, lalu tekan Bayar sekarang.",
  },
};
