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
import { getHttpErrorDetails } from "@/lib/axios";

import {
  productErrorMessage,
  useStaffPerfumes,
  useStaffProduct,
  useStaffSizes,
  useUpdateRates,
  useUpdateScent,
  type ScentPatch,
  type ScentSaved,
} from "../api";
import {
  countRows,
  filterRows,
  offSaleReason,
  perfumeName,
  perfumeRows,
  ratesText,
  rateTiers,
  rowButtonId,
} from "../labels";
import type { PerfumeRow, Rates, RateTier } from "../types";
import BulkRateForm, {
  BULK_RATE_INPUT_ID,
  BULK_START_ID,
} from "./bulk-rate-form";
import PerfumePanel, { type PanelAction } from "./perfume-panel";
import ProductList, { type ProductDone } from "./product-list";

const LINK = "underline underline-offset-4 hover:text-gold-accent";
const BULK_BUTTON_ID = "produk-banyak-buka";
const NAMES_IN_ERROR = 3;

function siteNote(refreshed: boolean): string {
  return refreshed
    ? "Website sudah mengikuti."
    : "Website mengikuti dalam beberapa menit.";
}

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
  const [bulkDone, setBulkDone] = useState<string | null>(null);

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
  const saving: PanelAction | null = !updateScent.isPending
    ? null
    : updateScent.variables.patch.out_of_stock === undefined
      ? "rates"
      : "availability";

  const closeRow = () => {
    setOpenId(null);
    setPanelError(null);
    setDone(null);
  };

  const toggle = (scentId: number) => {
    if (updateScent.isPending) {
      return;
    }
    setOpenId(openId === scentId ? null : scentId);
    setPanelError(null);
    setDone(null);
    setBulkDone(null);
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

  const startSelecting = () => {
    flushSync(() => {
      closeRow();
      setSelecting(true);
      setSelectedIds([]);
      setBulkError(null);
      setBulkDone(null);
    });
    document.getElementById(BULK_START_ID)?.focus();
  };

  const stopSelecting = (doneText: string | null = null) => {
    flushSync(() => {
      setSelecting(false);
      setSelectedIds([]);
      setBulkError(null);
      setBulkDone(doneText);
    });
    document.getElementById(BULK_BUTTON_ID)?.focus();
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
        {done?.text ?? bulkDone ?? ""}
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
        ) : (
          <>
            <Button
              type="button"
              id={BULK_BUTTON_ID}
              variant="line"
              size="atelier"
              onClick={startSelecting}
              className="mt-6 w-full min-[560px]:w-auto"
            >
              Ubah tarif banyak sekaligus
            </Button>
            {bulkDone && (
              <Typography
                variant="caption"
                className="mt-3 flex items-start gap-2"
              >
                <CheckIcon
                  aria-hidden
                  className="mt-0.5 size-3.5 shrink-0 text-gold-accent"
                  strokeWidth={2}
                />
                {bulkDone}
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
                onRates={(rates) => setRates(openRow, rates)}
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
