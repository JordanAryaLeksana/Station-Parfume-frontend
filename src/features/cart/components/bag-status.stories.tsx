import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AxiosError } from "axios";

import BagStatus from "./bag-status";

const httpError = (status: number) =>
  Object.assign(new AxiosError("Request failed"), { response: { status } });

const meta = {
  title: "Cart/Bag Status",
  component: BagStatus,
  parameters: {
    docs: {
      description: {
        component:
          "The line under the bag button on a product page, after Masukkan ke tas: a link to the bag when it worked, or what went wrong in words the buyer understands (the backend's own messages are technical).",
      },
    },
  },
  argTypes: {
    added: { control: "boolean", description: "The item went into the bag." },
    error: {
      control: false,
      description: "The error of the add-to-bag request, if it failed.",
    },
  },
  args: { added: false, error: null },
} satisfies Meta<typeof BagStatus>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Added: Story = { args: { added: true } };

export const NotEnoughStock: Story = { args: { error: httpError(400) } };

export const NoLongerExists: Story = { args: { error: httpError(404) } };

export const SessionEnded: Story = { args: { error: httpError(401) } };

export const NetworkError: Story = {
  args: { error: new AxiosError("Network Error", "ERR_NETWORK") },
};
