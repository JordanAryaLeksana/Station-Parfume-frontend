import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import Typography from "@/components/shared/typography";

import InfoFacts from "./info-facts";

const meta = {
  title: "Info/Facts",
  component: InfoFacts,
  parameters: {
    docs: {
      description: {
        component:
          "A short list of terms and their values, such as a courier's area, cost and tracking. Terms and values sit side by side from 560px and stack below that. It takes the text style of the block around it.",
      },
    },
  },
  args: {
    items: [
      { term: "Wilayah", value: "Jabodetabek, Jawa Tengah, dan Jawa Timur" },
      { term: "Ongkir", value: "Gratis, ditanggung toko" },
      { term: "Resi", value: "Ada, bisa dilacak di situs Wahana" },
    ],
  },
  decorators: [
    (Story) => (
      <Typography
        as="div"
        variant="body"
        className="w-160 max-w-full text-muted-foreground"
      >
        <Story />
      </Typography>
    ),
  ],
} satisfies Meta<typeof InfoFacts>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
