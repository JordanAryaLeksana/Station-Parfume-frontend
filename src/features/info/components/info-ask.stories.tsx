import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import InfoAsk from "./info-ask";

const meta = {
  title: "Info/Ask",
  component: InfoAsk,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "The closing row of an info page: a WhatsApp button for questions the page did not answer, and a link to a related page. Without a shop number the WhatsApp button is left out and the text points to the link.",
      },
    },
  },
  args: {
    whatsappHref: "https://wa.me/",
    link: { href: "/faq", label: "Lihat FAQ" },
  },
} satisfies Meta<typeof InfoAsk>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutWhatsApp: Story = {
  args: { whatsappHref: null },
};
