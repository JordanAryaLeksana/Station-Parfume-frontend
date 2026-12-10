import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import PerfumePanel from "./perfume-panel";
import {
  greenteaDetail,
  greenteaRow,
  kasturiDetail,
  kasturiRow,
  kasturiSpecialDetail,
  lavenderDetail,
  lavenderRow,
  melatiDetail,
  melatiHiddenRow,
  melatiRow,
  staffPerfumeRows,
} from "./product-fixtures";
import ProductList from "./product-list";

const panelActions = {
  onAvailability: () => {},
  onShown: () => {},
  onRates: () => {},
  onSpecialPrices: () => {},
  onTexts: () => {},
  onRemove: () => {},
  onClose: () => {},
};

const meta = {
  title: "Staff/Product List",
  component: ProductList,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The body of /admin/produk: one row per perfume under thin rules, with its two rates per ml as a caption and Bibit habis in gold when its oil has run out. A second caption says why a perfume is not on the website (hidden, a draft, or no rates yet). A row is a button: it opens the perfume's panel in place, where the oil is marked as run out or back, and the two rates are edited with the price of every size shown as it will be on the website. Under the rates, Atur harga khusus swaps the rate form for the special price form of that perfume, and Ubah keterangan swaps it for the form with its name, description and facts. After saving, the panel closes and the row says what was saved. In selection mode (Ubah tarif banyak sekaligus) a row is a checkbox instead, and a bar that stays at the bottom counts the ticked perfumes.",
      },
    },
  },
  args: {
    rows: staffPerfumeRows,
    onToggle: () => {},
  },
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-330 px-5 pb-16 min-[980px]:px-10">
        <div className="max-w-3xl">
          <Story />
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof ProductList>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const RowOpen: Story = {
  args: {
    openId: kasturiRow.scent.id,
    panel: (
      <PerfumePanel row={kasturiRow} detail={kasturiDetail} {...panelActions} />
    ),
  },
};

export const RowOpenSpecialPrice: Story = {
  args: {
    openId: kasturiRow.scent.id,
    panel: (
      <PerfumePanel
        row={kasturiRow}
        detail={kasturiSpecialDetail}
        {...panelActions}
      />
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          "A perfume with a special price on one size. The price table marks that size, and the line above Atur harga khusus names it.",
      },
    },
  },
};

export const RowOpenOutOfStock: Story = {
  args: {
    openId: lavenderRow.scent.id,
    panel: (
      <PerfumePanel
        row={lavenderRow}
        detail={lavenderDetail}
        {...panelActions}
      />
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          "A perfume whose oil has run out. It stays on the website marked Stok habis, and the button brings it back.",
      },
    },
  },
};

export const RowOpenDraft: Story = {
  args: {
    openId: greenteaRow.scent.id,
    panel: (
      <PerfumePanel
        row={greenteaRow}
        detail={greenteaDetail}
        {...panelActions}
      />
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          "A perfume that is still a draft and has no rates yet. The panel says so instead of saying it can be bought, and every price reads belum ada harga.",
      },
    },
  },
};

export const RowOpenAddedHere: Story = {
  args: {
    openId: melatiRow.scent.id,
    panel: (
      <PerfumePanel row={melatiRow} detail={melatiDetail} {...panelActions} />
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          "A perfume that was added on this page instead of through the catalog file. Only such a perfume has Tampil di website, with a button that hides it from the website. The caption at the end says that its poster has not been made yet.",
      },
    },
  },
};

export const RowOpenHidden: Story = {
  args: {
    rows: staffPerfumeRows.map((row) =>
      row.scent.id === melatiRow.scent.id ? melatiHiddenRow : row,
    ),
    openId: melatiHiddenRow.scent.id,
    panel: (
      <PerfumePanel
        row={melatiHiddenRow}
        detail={melatiDetail}
        {...panelActions}
      />
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          "The same perfume while it is hidden. The row says Disembunyikan dari website, and the button shows it again.",
      },
    },
  },
};

export const PricesLoading: Story = {
  args: {
    openId: kasturiRow.scent.id,
    panel: <PerfumePanel row={kasturiRow} {...panelActions} />,
  },
};

export const PricesFailed: Story = {
  args: {
    openId: kasturiRow.scent.id,
    panel: (
      <PerfumePanel
        row={kasturiRow}
        detailFailed
        onRetryDetail={() => {}}
        {...panelActions}
      />
    ),
  },
};

export const Saving: Story = {
  args: {
    openId: kasturiRow.scent.id,
    panel: (
      <PerfumePanel
        row={kasturiRow}
        detail={kasturiDetail}
        saving="rates"
        {...panelActions}
      />
    ),
  },
};

export const Refused: Story = {
  args: {
    openId: kasturiRow.scent.id,
    panel: (
      <PerfumePanel
        row={kasturiRow}
        detail={kasturiDetail}
        error={{
          action: "rates",
          message:
            "Tidak bisa terhubung ke server. Periksa koneksi lalu coba lagi.",
        }}
        {...panelActions}
      />
    ),
  },
};

export const Saved: Story = {
  args: {
    done: {
      scentId: lavenderRow.scent.id,
      text: "Tersimpan. Lavender sekarang bertanda bibit habis. Website sudah mengikuti.",
    },
  },
};

export const Selecting: Story = {
  args: {
    selection: {
      ids: [kasturiRow.scent.id, lavenderRow.scent.id],
      onToggle: () => {},
      onContinue: () => {},
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Selection mode, under the form that changes many rates at once. Isi tarif baru in the bottom bar moves the focus to the first rate field of that form.",
      },
    },
  },
};
