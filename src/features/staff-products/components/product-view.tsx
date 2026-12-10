"use client";

import type * as React from "react";
import { useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { CheckIcon } from "lucide-react";
import { cn } from "cn";

import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { useSession } from "@/features/auth/api";
import { isManager, isStaff } from "@/features/auth/roles";
import { siteNote } from "@/features/catalog/api";
import { GRADES } from "@/features/catalog/filters";
import { getHttpErrorDetails } from "@/lib/axios";
import { formatRupiah } from "@/lib/format";

import {
  productErrorMessage,
  useCreatePerfume,
  useDeleteProduct,
  useSetProductShown,
  useStaffPerfumes,
  useStaffProduct,
  useStaffSizes,
  useUpdateBottlePrices,
  useUpdateProductTexts,
  useUpdateRates,
  useUpdateScent,
  useUpdateSpecialPrices,
  type BottlePriceChange,
  type NewPerfumeValues,
  type ProductTextsPatch,
  type ScentPatch,
  type ScentSaved,
  type SpecialPriceChange,
} from "../api";
import {
  countRows,
  filterRows,
  listText,
  NAME_TAKEN,
  offSaleReason,
  perfumeName,
  perfumeRows,
  productTitle,
  ratesText,
  rateTiers,
  rowButtonId,
  specialSavedText,
  textsSavedText,
  tierText,
  type SpecialPriceLine,
} from "../labels";
import type { PerfumeRow, Rates, RateTier } from "../types";
import BottlePriceForm, { BOTTLE_START_ID } from "./bottle-price-form";
import BulkRateForm, {
  BULK_RATE_INPUT_ID,
  BULK_START_ID,
} from "./bulk-rate-form";
import NewPerfumeForm, { NEW_PERFUME_START_ID } from "./new-perfume-form";
import PerfumePanel, { type PanelAction } from "./perfume-panel";
import ProductList, { type ProductDone } from "./product-list";

const LINK = "underline underline-offset-4 hover:text-gold-accent";
const BULK_BUTTON_ID = "produk-banyak-buka";
const BOTTLE_BUTTON_ID = "produk-botol-buka";
const ADD_BUTTON_ID = "produk-baru-buka";
const SEARCH_ID = "produk-cari";
const NAMES_IN_ERROR = 3;

function savedText(row: PerfumeRow, saved: ScentSaved, text: string): string {
  return offSaleReason({ product: row.product, scent: saved.scent })
    ? text
    : `${text} ${siteNote(saved.refreshed)}`;
}

export default function ProductView() {
  const session = useSession();
  const perfumes = useStaffPerfumes();
  const sizes = useStaffSizes();
  const updateScent = useUpdateScent();
  const updateRates = useUpdateRates();
  const updateSpecial = useUpdateSpecialPrices();
  const updateTexts = useUpdateProductTexts();
  const updateBottles = useUpdateBottlePrices();
  const updateShown = useSetProductShown();
  const createPerfume = useCreatePerfume();
  const deleteProduct = useDeleteProduct();
  const [search, setSearch] = useState("");
  const [onlyOut, setOnlyOut] = useState(false);
  const [openId, setOpenId] = useState<number | null>(null);
  const [done, setDone] = useState<ProductDone | null>(null);
  const [panelError, setPanelError] = useState<{
    action: PanelAction;
    message: string;
  } | null>(null);
  const [selecting, setSelecting] = useState(false);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [bulkProgress, setBulkProgress] = useState<number | null>(null);
  const [bulkError, setBulkError] = useState<string | null>(null);
  const [bottleOpen, setBottleOpen] = useState(false);
  const [bottleError, setBottleError] = useState<string | null>(null);
  const [toolDone, setToolDone] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [addError, setAddError] = useState<{
    name?: string;
    form?: string;
  } | null>(null);

  if (session.isPending) {
    return <ViewMessage>Memuat…</ViewMessage>;
  }
  if (!session.data) {
    return (
      <ViewMessage>
        Masuk dulu dengan akun staf.{" "}
        <Link href="/login?next=/admin/produk" className={LINK}>
          Masuk
        </Link>
      </ViewMessage>
    );
  }

  const role = session.data.user.role;

  if (!isManager(role) || getHttpErrorDetails(perfumes.error).status === 403) {
    return isStaff(role) ? (
      <ViewMessage>
        Akun ini tidak punya akses ke halaman produk.{" "}
        <Link href="/admin/pesanan" className={LINK}>
          Kembali ke pesanan masuk
        </Link>
      </ViewMessage>
    ) : (
      <ViewMessage>
        Akun ini tidak punya akses ke halaman staf.{" "}
        <Link href="/akun" className={LINK}>
          Kembali ke akun
        </Link>
      </ViewMessage>
    );
  }

  const rows = perfumeRows(perfumes.data ?? []);
  const totals = countRows(rows);
  const shown = filterRows(rows, { search, onlyOut, keepId: done?.scentId });
  const openRow = rows.find(({ scent }) => scent.id === openId);
  const saving: PanelAction | null = deleteProduct.isPending
    ? "remove"
    : updateSpecial.isPending
      ? "special"
      : updateTexts.isPending
        ? "texts"
        : updateShown.isPending
          ? "shown"
          : !updateScent.isPending
            ? null
            : updateScent.variables.patch.out_of_stock === undefined
              ? "rates"
              : "availability";
  const exampleTier =
    rateTiers(rows).find(
      (tier) => tier.murni !== null || tier.campur !== null,
    ) ?? null;

  const closeRow = () => {
    setOpenId(null);
    setPanelError(null);
    setDone(null);
  };

  const toggle = (scentId: number) => {
    if (
      updateScent.isPending ||
      updateSpecial.isPending ||
      updateTexts.isPending ||
      updateShown.isPending ||
      updateBottles.isPending ||
      createPerfume.isPending ||
      deleteProduct.isPending
    ) {
      return;
    }
    setOpenId(openId === scentId ? null : scentId);
    setPanelError(null);
    setDone(null);
    setToolDone(null);
    setBottleOpen(false);
    setBottleError(null);
    setAdding(false);
    setAddError(null);
  };

  const finish = (scentId: number, text: string) => {
    setOpenId(null);
    setDone({ scentId, text });
    document.getElementById(rowButtonId(scentId))?.focus();
  };

  const save = (
    row: PerfumeRow,
    action: PanelAction,
    patch: ScentPatch,
    text: (saved: ScentSaved) => string,
  ) => {
    setPanelError(null);
    setDone(null);
    updateScent.mutate(
      { scentId: row.scent.id, patch },
      {
        onSuccess: (saved) => finish(saved.scent.id, text(saved)),
        onError: (error) => {
          setPanelError({
            action,
            message: productErrorMessage(
              error,
              action === "rates"
                ? "Tarif gagal disimpan. Coba lagi."
                : "Tanda bibit gagal disimpan. Coba lagi.",
            ),
          });
          if (getHttpErrorDetails(error).status === 404) {
            void perfumes.refetch();
          }
        },
      },
    );
  };

  const setAvailability = (row: PerfumeRow, outOfStock: boolean) => {
    const name = perfumeName(row);

    save(row, "availability", { out_of_stock: outOfStock }, (saved) =>
      savedText(
        row,
        saved,
        outOfStock
          ? `Tersimpan. ${name} sekarang bertanda bibit habis.`
          : offSaleReason(row)
            ? `Tersimpan. Bibit ${name} tercatat ada lagi.`
            : `Tersimpan. ${name} bisa dibeli lagi.`,
      ),
    );
  };

  const setRates = (row: PerfumeRow, rates: Rates) => {
    const name = perfumeName(row);

    if (
      rates.murni === row.scent.price_per_ml_murni &&
      rates.campur === row.scent.price_per_ml_campur
    ) {
      finish(row.scent.id, `Tarif ${name} tidak berubah.`);
      return;
    }

    save(
      row,
      "rates",
      { price_per_ml_murni: rates.murni, price_per_ml_campur: rates.campur },
      (saved) =>
        savedText(
          row,
          saved,
          `Tersimpan. Tarif ${name} sekarang ${ratesText(rates)} per ml.`,
        ),
    );
  };

  const setSpecialPrices = (
    row: PerfumeRow,
    changes: SpecialPriceChange[],
    lines: SpecialPriceLine[],
  ) => {
    const name = perfumeName(row);

    if (changes.length === 0) {
      finish(row.scent.id, `Harga khusus ${name} tidak berubah.`);
      return;
    }

    setPanelError(null);
    setDone(null);
    updateSpecial.mutate(
      { changes },
      {
        onSuccess: ({ refreshed }) => {
          const text = specialSavedText(name, changes, lines);

          finish(
            row.scent.id,
            offSaleReason(row) ? text : `${text} ${siteNote(refreshed)}`,
          );
        },
        onError: (error) => {
          setPanelError({
            action: "special",
            message: productErrorMessage(
              error,
              "Harga khusus gagal disimpan. Coba lagi.",
            ),
          });
          if (getHttpErrorDetails(error).status === 404) {
            void perfumes.refetch();
          }
        },
      },
    );
  };

  const setTexts = (row: PerfumeRow, patch: ProductTextsPatch) => {
    const name = perfumeName(row);

    if (Object.keys(patch).length === 0) {
      finish(row.scent.id, `Keterangan ${name} tidak berubah.`);
      return;
    }

    setPanelError(null);
    setDone(null);
    updateTexts.mutate(
      { productId: row.product.id, patch },
      {
        onSuccess: ({ product, refreshed }) => {
          const text = textsSavedText(
            name,
            perfumeName({ product, scent: row.scent }),
            patch,
          );

          finish(
            row.scent.id,
            offSaleReason(row) ? text : `${text} ${siteNote(refreshed)}`,
          );
        },
        onError: (error) => {
          setPanelError({
            action: "texts",
            message: productErrorMessage(
              error,
              "Keterangan gagal disimpan. Coba lagi.",
            ),
          });
          if (getHttpErrorDetails(error).status === 404) {
            void perfumes.refetch();
          }
        },
      },
    );
  };

  const setShown = (row: PerfumeRow, shown: boolean) => {
    const name = perfumeName(row);

    setPanelError(null);
    setDone(null);
    updateShown.mutate(
      { productId: row.product.id, shown },
      {
        onSuccess: ({ refreshed }) =>
          finish(
            row.scent.id,
            `Tersimpan. ${name} ${shown ? "ditampilkan di" : "disembunyikan dari"} website. ${siteNote(refreshed)}`,
          ),
        onError: (error) => {
          setPanelError({
            action: "shown",
            message: productErrorMessage(
              error,
              "Perubahan gagal disimpan. Coba lagi.",
            ),
          });
          if (getHttpErrorDetails(error).status === 404) {
            void perfumes.refetch();
          }
        },
      },
    );
  };

  const removePerfume = (row: PerfumeRow) => {
    const name = productTitle(row.product);
    const wasShown = row.product.status === "active";

    setPanelError(null);
    setDone(null);
    deleteProduct.mutate(
      { productId: row.product.id, shown: wasShown },
      {
        onSuccess: ({ refreshed }) => {
          flushSync(() => {
            setOpenId(null);
            setToolDone(
              wasShown
                ? `${name} sudah dihapus. ${siteNote(refreshed)}`
                : `${name} sudah dihapus.`,
            );
          });
          document.getElementById(SEARCH_ID)?.focus();
        },
        onError: (error) => {
          setPanelError({
            action: "remove",
            message: productErrorMessage(
              error,
              "Parfum gagal dihapus. Coba lagi.",
            ),
          });
          if (getHttpErrorDetails(error).status === 404) {
            void perfumes.refetch();
          }
        },
      },
    );
  };

  const startAdding = () => {
    flushSync(() => {
      closeRow();
      setAdding(true);
      setAddError(null);
      setToolDone(null);
    });
    document.getElementById(NEW_PERFUME_START_ID)?.focus();
  };

  const stopAdding = () => {
    flushSync(() => {
      setAdding(false);
      setAddError(null);
    });
    document.getElementById(ADD_BUTTON_ID)?.focus();
  };

  const addPerfume = (values: NewPerfumeValues) => {
    const categoryId = rows[0]?.product.category_id;

    if (categoryId === undefined) {
      return;
    }

    setAddError(null);
    createPerfume.mutate(
      { categoryId, values },
      {
        onSuccess: ({ product, refreshed }) => {
          const scent = product.scents?.[0];
          const name = scent ? perfumeName({ product, scent }) : product.name;
          const text = values.shown
            ? `Tersimpan. ${name} ditambahkan. ${siteNote(refreshed)}`
            : `Tersimpan. ${name} ditambahkan, belum tampil di website.`;

          flushSync(() => {
            setAdding(false);
            setSearch("");
            setOpenId(null);
            setPanelError(null);
            setDone(scent ? { scentId: scent.id, text } : null);
            setToolDone(scent ? null : text);
          });
          document
            .getElementById(scent ? rowButtonId(scent.id) : ADD_BUTTON_ID)
            ?.focus();
        },
        onError: (error) => {
          if (getHttpErrorDetails(error).status === 409) {
            flushSync(() => setAddError({ name: NAME_TAKEN }));
            document.getElementById(NEW_PERFUME_START_ID)?.focus();
            return;
          }
          setAddError({
            form: productErrorMessage(
              error,
              "Parfum gagal ditambahkan. Coba lagi.",
            ),
          });
        },
      },
    );
  };

  const startSelecting = () => {
    flushSync(() => {
      closeRow();
      setSelecting(true);
      setSelectedIds([]);
      setBulkError(null);
      setToolDone(null);
    });
    document.getElementById(BULK_START_ID)?.focus();
  };

  const stopSelecting = (doneText: string | null = null) => {
    flushSync(() => {
      setSelecting(false);
      setSelectedIds([]);
      setBulkError(null);
      setToolDone(doneText);
    });
    document.getElementById(BULK_BUTTON_ID)?.focus();
  };

  const startBottles = () => {
    flushSync(() => {
      closeRow();
      setBottleOpen(true);
      setBottleError(null);
      setToolDone(null);
    });
    document.getElementById(BOTTLE_START_ID)?.focus();
  };

  const stopBottles = (doneText: string | null = null) => {
    flushSync(() => {
      setBottleOpen(false);
      setBottleError(null);
      setToolDone(doneText);
    });
    document.getElementById(BOTTLE_BUTTON_ID)?.focus();
  };

  const saveBottles = (changes: BottlePriceChange[]) => {
    if (changes.length === 0) {
      stopBottles("Harga botol tidak berubah.");
      return;
    }

    setBottleError(null);
    updateBottles.mutate(
      { changes },
      {
        onSuccess: ({ saved, failed, refreshed }) => {
          const savedText =
            saved.length === 0
              ? ""
              : `Tersimpan. Harga botol ${listText(
                  saved.map(
                    (size) =>
                      `${size.label} sekarang ${formatRupiah(size.bottle_price)}`,
                  ),
                )}. ${siteNote(refreshed)}`;

          if (failed.length === 0) {
            stopBottles(savedText);
            return;
          }

          const failedLabels = failed.map(
            ({ sizeId }) =>
              sizes.data?.find((size) => size.id === sizeId)?.label ??
              "satu ukuran",
          );

          setBottleError(
            [
              saved.length === 0
                ? "Harga botol gagal disimpan."
                : `${savedText} Harga botol ${listText(failedLabels)} gagal disimpan.`,
              productErrorMessage(
                failed[0].error,
                "",
                "Ukuran ini sudah tidak ada. Muat ulang halaman ini.",
              ),
            ]
              .filter(Boolean)
              .join(" "),
          );
        },
      },
    );
  };

  const toggleSelected = (scentId: number) => {
    setSelectedIds((ids) =>
      ids.includes(scentId)
        ? ids.filter((id) => id !== scentId)
        : [...ids, scentId],
    );
  };

  const toggleTier = (tier: RateTier) => {
    setSelectedIds((ids) =>
      tier.scentIds.every((id) => ids.includes(id))
        ? ids.filter((id) => !tier.scentIds.includes(id))
        : [...new Set([...ids, ...tier.scentIds])],
    );
  };

  const saveMany = (rates: Partial<Rates>) => {
    if (selectedIds.length === 0) {
      setBulkError("Centang dulu parfum yang tarifnya mau diubah.");
      return;
    }

    setBulkError(null);
    setBulkProgress(0);
    updateRates.mutate(
      { scentIds: selectedIds, rates, onProgress: setBulkProgress },
      {
        onSettled: () => setBulkProgress(null),
        onSuccess: ({ saved, failed, refreshed }) => {
          if (failed.length === 0) {
            stopSelecting(
              `Tersimpan untuk ${saved.length} parfum: ${ratesText(rates)} per ml. ${siteNote(refreshed)}`,
            );
            return;
          }

          const failedIds = failed.map((item) => item.scentId);
          const names = rows
            .filter(({ scent }) => failedIds.includes(scent.id))
            .map(perfumeName);
          const reason = productErrorMessage(failed[0].error, "");

          setSelectedIds(failedIds);
          setBulkError(
            [
              saved.length === 0
                ? "Tarif gagal disimpan."
                : `${saved.length} parfum tersimpan, ${failed.length} gagal: ${names
                    .slice(0, NAMES_IN_ERROR)
                    .join(
                      ", ",
                    )}${names.length > NAMES_IN_ERROR ? `, dan ${names.length - NAMES_IN_ERROR} lainnya` : ""}. Yang gagal masih dicentang, jadi tinggal simpan lagi.`,
              reason,
            ]
              .filter(Boolean)
              .join(" "),
          );
        },
      },
    );
  };

  return (
    <div className="mt-8 max-w-3xl">
      <div className="flex flex-col gap-3 min-[560px]:flex-row min-[560px]:items-center min-[560px]:gap-6">
        <Input
          id={SEARCH_ID}
          type="search"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            closeRow();
          }}
          aria-label="Cari parfum"
          placeholder="Cari nama parfum"
          className="min-[560px]:max-w-sm"
        />
        <label className="flex min-h-11 cursor-pointer items-center gap-3">
          <Checkbox
            checked={onlyOut}
            onChange={(event) => {
              setOnlyOut(event.target.checked);
              closeRow();
            }}
          />
          <Typography as="span" variant="body">
            Hanya yang bibitnya habis
          </Typography>
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3">
        {perfumes.data && perfumes.isError ? (
          <Typography variant="caption" className="text-destructive">
            Gagal memuat ulang. Data di bawah mungkin sudah berubah.
          </Typography>
        ) : (
          <Typography
            variant="caption"
            className="text-muted-foreground tabular-nums"
          >
            {perfumes.data
              ? `${totals.total} parfum · ${totals.out} bibit habis`
              : perfumes.isError
                ? "Parfum belum termuat"
                : "Memuat parfum…"}
          </Typography>
        )}
        {perfumes.data && (
          <button
            type="button"
            disabled={perfumes.isFetching}
            onClick={() => void perfumes.refetch()}
            className={cn(LINK, "text-sm disabled:no-underline")}
          >
            {perfumes.isFetching ? "Memuat ulang…" : "Muat ulang"}
          </button>
        )}
      </div>

      <Typography role="status" className="sr-only">
        {done?.text ?? toolDone ?? ""}
      </Typography>

      {rows.length > 0 &&
        (selecting ? (
          <BulkRateForm
            tiers={rateTiers(rows)}
            selectedIds={selectedIds}
            selectedNames={rows
              .filter(({ scent }) => selectedIds.includes(scent.id))
              .map(perfumeName)}
            sizes={sizes.data}
            pending={updateRates.isPending}
            progress={bulkProgress}
            errorMessage={bulkError}
            onToggleTier={toggleTier}
            onClear={() => setSelectedIds([])}
            onSubmit={saveMany}
            onClose={() => stopSelecting()}
          />
        ) : bottleOpen ? (
          sizes.data ? (
            <BottlePriceForm
              sizes={sizes.data}
              exampleTier={exampleTier}
              pending={updateBottles.isPending}
              errorMessage={bottleError}
              onSubmit={saveBottles}
              onClose={() => stopBottles()}
            />
          ) : (
            <ViewMessage>
              {sizes.isError
                ? "Ukuran botol gagal dimuat. "
                : "Memuat ukuran botol… "}
              {sizes.isError && (
                <>
                  <button
                    type="button"
                    onClick={() => void sizes.refetch()}
                    className={LINK}
                  >
                    Coba lagi
                  </button>{" "}
                </>
              )}
              <button
                type="button"
                id={BOTTLE_START_ID}
                onClick={() => stopBottles()}
                className={LINK}
              >
                Tutup
              </button>
            </ViewMessage>
          )
        ) : adding ? (
          <NewPerfumeForm
            sizes={sizes.data}
            commonRates={Object.fromEntries(
              GRADES.flatMap((grade) => {
                const tier = rateTiers(
                  rows.filter(({ product }) => product.grade === grade),
                ).find((item) => item.murni !== null && item.campur !== null);

                return tier ? [[grade, tierText(tier)]] : [];
              }),
            )}
            pending={createPerfume.isPending}
            nameError={addError?.name}
            errorMessage={addError?.form}
            onSubmit={addPerfume}
            onClose={stopAdding}
          />
        ) : (
          <>
            <div className="mt-6 flex flex-col gap-3 min-[560px]:flex-row min-[560px]:flex-wrap">
              <Button
                type="button"
                id={ADD_BUTTON_ID}
                variant="line"
                size="atelier"
                onClick={startAdding}
              >
                Tambah parfum
              </Button>
              <Button
                type="button"
                id={BULK_BUTTON_ID}
                variant="line"
                size="atelier"
                onClick={startSelecting}
              >
                Ubah tarif banyak sekaligus
              </Button>
              <Button
                type="button"
                id={BOTTLE_BUTTON_ID}
                variant="line"
                size="atelier"
                onClick={startBottles}
              >
                Ubah harga botol
              </Button>
            </div>
            {toolDone && (
              <Typography
                variant="caption"
                className="mt-3 flex items-start gap-2"
              >
                <CheckIcon
                  aria-hidden
                  className="mt-0.5 size-3.5 shrink-0 text-gold-accent"
                  strokeWidth={2}
                />
                {toolDone}
              </Typography>
            )}
          </>
        ))}

      {perfumes.isError && !perfumes.data ? (
        <ViewMessage>
          Parfum gagal dimuat.{" "}
          <button
            type="button"
            onClick={() => perfumes.refetch()}
            className={LINK}
          >
            Coba lagi
          </button>
        </ViewMessage>
      ) : !perfumes.data ? (
        <ul aria-hidden className="mt-4 border-t border-border">
          {[0, 1, 2, 3, 4].map((row) => (
            <li
              key={row}
              className="flex flex-col gap-2 border-b border-border py-4"
            >
              <span className="block h-4 w-48 max-w-[60%] bg-muted motion-safe:animate-pulse" />
              <span className="block h-3 w-64 max-w-[80%] bg-muted motion-safe:animate-pulse" />
            </li>
          ))}
        </ul>
      ) : rows.length === 0 ? (
        <ViewMessage>
          Belum ada parfum di katalog. Parfum muncul di sini setelah ditambahkan
          ke katalog.
        </ViewMessage>
      ) : shown.length === 0 ? (
        <ViewMessage>
          {search.trim()
            ? `Tidak ada parfum${onlyOut ? " yang bibitnya habis dan" : " yang"} cocok dengan “${search.trim()}”.`
            : "Tidak ada parfum yang bibitnya habis."}
        </ViewMessage>
      ) : (
        <ProductList
          rows={shown}
          openId={openId}
          onToggle={toggle}
          done={done}
          selection={
            selecting
              ? {
                  ids: selectedIds,
                  disabled: updateRates.isPending,
                  onToggle: toggleSelected,
                  onContinue: () => {
                    const field = document.getElementById(BULK_RATE_INPUT_ID);

                    field?.focus({ preventScroll: true });
                    field?.scrollIntoView({ block: "center" });
                  },
                }
              : null
          }
          panel={
            openRow && (
              <OpenRowPanel
                key={openRow.scent.id}
                row={openRow}
                saving={saving}
                error={panelError}
                onAvailability={(outOfStock) =>
                  setAvailability(openRow, outOfStock)
                }
                onShown={(shown) => setShown(openRow, shown)}
                onRates={(rates) => setRates(openRow, rates)}
                onSpecialPrices={(changes, lines) =>
                  setSpecialPrices(openRow, changes, lines)
                }
                onTexts={(patch) => setTexts(openRow, patch)}
                onRemove={() => removePerfume(openRow)}
                onClose={() => {
                  closeRow();
                  document
                    .getElementById(rowButtonId(openRow.scent.id))
                    ?.focus();
                }}
              />
            )
          }
        />
      )}
    </div>
  );
}

function OpenRowPanel({
  row,
  ...panel
}: Omit<
  React.ComponentProps<typeof PerfumePanel>,
  "detail" | "detailFailed" | "onRetryDetail"
>) {
  const detail = useStaffProduct(row.product.id);

  return (
    <PerfumePanel
      row={row}
      detail={detail.data}
      detailFailed={detail.isError}
      onRetryDetail={() => void detail.refetch()}
      {...panel}
    />
  );
}

function ViewMessage({ children }: { children: React.ReactNode }) {
  return (
    <Typography role="status" className="mt-8 text-muted-foreground">
      {children}
    </Typography>
  );
}
