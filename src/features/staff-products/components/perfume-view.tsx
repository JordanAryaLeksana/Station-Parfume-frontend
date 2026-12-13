"use client";

import type * as React from "react";
import { useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { cn } from "cn";

import Typography from "@/components/shared/typography";
import { useSession } from "@/features/auth/api";
import { isManager, isStaff } from "@/features/auth/roles";
import { siteNote } from "@/features/catalog/api";
import { getHttpErrorDetails } from "@/lib/axios";

import {
  productErrorMessage,
  useDeleteProduct,
  useSetProductShown,
  useStaffPerfumes,
  useStaffProduct,
  useUpdateProductTexts,
  useUpdateScent,
  useUpdateSpecialPrices,
  type ProductTextsPatch,
  type ScentPatch,
  type ScentSaved,
  type SpecialPriceChange,
} from "../api";
import {
  offSaleReason,
  perfumeHref,
  perfumeName,
  perfumeRows,
  productTitle,
  ratesText,
  specialSavedText,
  textsSavedText,
  type SpecialPriceLine,
} from "../labels";
import type { PerfumeRow, Rates } from "../types";
import PerfumeDetail, {
  AVAILABILITY_BUTTON_ID,
  RATES_FORM_ID,
  SHOWN_BUTTON_ID,
  SPECIAL_BUTTON_ID,
  TEXTS_BUTTON_ID,
  type PerfumeAction,
  type PerfumeForm,
  type PerfumeOutcome,
} from "./perfume-detail";

const LINK = "underline underline-offset-4 hover:text-gold-accent";
const BACK = "/admin/produk";
const REMOVED_ID = "produk-terhapus";

const FOCUS_AFTER: Record<PerfumeAction, string> = {
  availability: `#${AVAILABILITY_BUTTON_ID}`,
  shown: `#${SHOWN_BUTTON_ID}`,
  rates: `#${RATES_FORM_ID} button[type="submit"]`,
  special: `#${SPECIAL_BUTTON_ID}`,
  texts: `#${TEXTS_BUTTON_ID}`,
  remove: `#${REMOVED_ID}`,
};

function savedText(row: PerfumeRow, saved: ScentSaved, text: string): string {
  return offSaleReason({ product: row.product, scent: saved.scent })
    ? text
    : `${text} ${siteNote(saved.refreshed)}`;
}

export default function PerfumeView({ productId }: { productId: number }) {
  const session = useSession();
  const params = useSearchParams();
  const perfumes = useStaffPerfumes();
  const detail = useStaffProduct(productId);
  const updateScent = useUpdateScent();
  const updateSpecial = useUpdateSpecialPrices();
  const updateTexts = useUpdateProductTexts();
  const updateShown = useSetProductShown();
  const deleteProduct = useDeleteProduct();
  const [openForm, setOpenForm] = useState<PerfumeForm | null>(null);
  const [outcome, setOutcome] = useState<PerfumeOutcome | null>(null);
  const [removed, setRemoved] = useState<string | null>(null);

  if (session.isPending) {
    return <ViewMessage>Memuat…</ViewMessage>;
  }
  if (!session.data) {
    return (
      <ViewMessage>
        Masuk dulu dengan akun staf.{" "}
        <Link
          href={`/login?next=${encodeURIComponent(`${BACK}/${productId}`)}`}
          className={LINK}
        >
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
  if (removed) {
    return (
      <Typography
        id={REMOVED_ID}
        role="status"
        tabIndex={-1}
        className="mt-8 outline-none"
      >
        {removed}{" "}
        <Link href={BACK} className={LINK}>
          Kembali ke daftar parfum
        </Link>
      </Typography>
    );
  }
  if (perfumes.isError && !perfumes.data) {
    return (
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
    );
  }
  if (!perfumes.data) {
    return <ViewMessage>Memuat parfum…</ViewMessage>;
  }

  const rows = perfumeRows(perfumes.data).filter(
    ({ product }) => product.id === productId,
  );
  const row =
    rows.find(({ scent }) => String(scent.id) === params.get("wangi")) ??
    rows[0];

  if (!row) {
    return (
      <ViewMessage>
        Parfum ini tidak ditemukan. Mungkin sudah dihapus.{" "}
        <Link href={BACK} className={LINK}>
          Kembali ke daftar parfum
        </Link>
      </ViewMessage>
    );
  }

  const saving: PerfumeAction | null = deleteProduct.isPending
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

  const begin = () => setOutcome(null);

  const finish = (action: PerfumeAction, text: string) => {
    flushSync(() => {
      setOpenForm(null);
      setOutcome({ action, text });
    });
    document.querySelector<HTMLElement>(FOCUS_AFTER[action])?.focus();
  };

  const fail = (action: PerfumeAction, error: unknown, fallback: string) => {
    flushSync(() =>
      setOutcome({
        action,
        text: productErrorMessage(error, fallback),
        failed: true,
      }),
    );
    if (action !== "special" && action !== "texts" && action !== "remove") {
      document.querySelector<HTMLElement>(FOCUS_AFTER[action])?.focus();
    }
    if (getHttpErrorDetails(error).status === 404) {
      void perfumes.refetch();
    }
  };

  const save = (
    action: "availability" | "rates",
    patch: ScentPatch,
    text: (saved: ScentSaved) => string,
  ) => {
    begin();
    updateScent.mutate(
      { scentId: row.scent.id, patch },
      {
        onSuccess: (saved) => finish(action, text(saved)),
        onError: (error) =>
          fail(
            action,
            error,
            action === "rates"
              ? "Tarif gagal disimpan. Coba lagi."
              : "Tanda bibit gagal disimpan. Coba lagi.",
          ),
      },
    );
  };

  const name = perfumeName(row);

  const setAvailability = (outOfStock: boolean) =>
    save("availability", { out_of_stock: outOfStock }, (saved) =>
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

  const setRates = (rates: Rates) => {
    if (
      rates.murni === row.scent.price_per_ml_murni &&
      rates.campur === row.scent.price_per_ml_campur
    ) {
      finish("rates", `Tarif ${name} tidak berubah.`);
      return;
    }

    save(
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
    changes: SpecialPriceChange[],
    lines: SpecialPriceLine[],
  ) => {
    if (changes.length === 0) {
      finish("special", `Harga khusus ${name} tidak berubah.`);
      return;
    }

    begin();
    updateSpecial.mutate(
      { changes },
      {
        onSuccess: ({ refreshed }) => {
          const text = specialSavedText(name, changes, lines);

          finish(
            "special",
            offSaleReason(row) ? text : `${text} ${siteNote(refreshed)}`,
          );
        },
        onError: (error) =>
          fail("special", error, "Harga khusus gagal disimpan. Coba lagi."),
      },
    );
  };

  const setTexts = (patch: ProductTextsPatch) => {
    if (Object.keys(patch).length === 0) {
      finish("texts", `Keterangan ${name} tidak berubah.`);
      return;
    }

    begin();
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
            "texts",
            offSaleReason(row) ? text : `${text} ${siteNote(refreshed)}`,
          );
        },
        onError: (error) =>
          fail("texts", error, "Keterangan gagal disimpan. Coba lagi."),
      },
    );
  };

  const setShown = (shown: boolean) => {
    begin();
    updateShown.mutate(
      { productId: row.product.id, shown },
      {
        onSuccess: ({ refreshed }) =>
          finish(
            "shown",
            `Tersimpan. ${name} ${shown ? "ditampilkan di" : "disembunyikan dari"} website. ${siteNote(refreshed)}`,
          ),
        onError: (error) =>
          fail("shown", error, "Perubahan gagal disimpan. Coba lagi."),
      },
    );
  };

  const remove = () => {
    const title = productTitle(row.product);
    const wasShown = row.product.status === "active";

    begin();
    deleteProduct.mutate(
      { productId: row.product.id, shown: wasShown },
      {
        onSuccess: ({ refreshed }) => {
          flushSync(() =>
            setRemoved(
              wasShown
                ? `${title} sudah dihapus. ${siteNote(refreshed)}`
                : `${title} sudah dihapus.`,
            ),
          );
          document.getElementById(REMOVED_ID)?.focus();
        },
        onError: (error) =>
          fail("remove", error, "Parfum gagal dihapus. Coba lagi."),
      },
    );
  };

  return (
    <>
      <Typography as="h1" variant="title">
        {name}
      </Typography>
      {rows.length > 1 && (
        <nav
          aria-label="Wangian"
          className="mt-4 flex flex-wrap gap-x-5 gap-y-2"
        >
          {rows.map((item) => (
            <Link
              key={item.scent.id}
              href={perfumeHref(item)}
              replace
              scroll={false}
              aria-current={item.scent.id === row.scent.id ? "page" : undefined}
              className={cn(
                "text-sm underline-offset-4 hover:text-gold-accent",
                item.scent.id === row.scent.id
                  ? "font-semibold underline"
                  : "text-muted-foreground",
              )}
            >
              {item.scent.name}
            </Link>
          ))}
        </nav>
      )}
      {perfumes.isError && (
        <Typography variant="caption" className="mt-3 text-destructive">
          Gagal memuat ulang. Data di bawah mungkin sudah berubah.
        </Typography>
      )}
      <Typography role="status" className="sr-only">
        {outcome && !outcome.failed ? outcome.text : ""}
      </Typography>
      <PerfumeDetail
        key={row.scent.id}
        row={row}
        detail={detail.data}
        detailFailed={detail.isError}
        onRetryDetail={() => void detail.refetch()}
        openForm={openForm}
        onOpenForm={(form) => {
          setOpenForm(form);
          setOutcome(null);
        }}
        saving={saving}
        outcome={outcome}
        onAvailability={setAvailability}
        onShown={setShown}
        onRates={setRates}
        onSpecialPrices={setSpecialPrices}
        onTexts={setTexts}
        onRemove={remove}
      />
    </>
  );
}

function ViewMessage({ children }: { children: React.ReactNode }) {
  return (
    <Typography role="status" className="mt-8 text-muted-foreground">
      {children}
    </Typography>
  );
}
