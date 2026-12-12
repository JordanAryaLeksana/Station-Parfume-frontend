"use client";

import type * as React from "react";
import { useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";

import Typography from "@/components/shared/typography";
import { useSession } from "@/features/auth/api";
import { isManager, isStaff } from "@/features/auth/roles";
import { siteNote } from "@/features/catalog/api";
import { getHttpErrorDetails } from "@/lib/axios";

import {
  productErrorMessage,
  useAddGoodsChoice,
  useDeleteProduct,
  useStaffGoods,
  useUpdateGoods,
  type NewChoiceValues,
} from "../api";
import { CHOICE_TAKEN, goodsSavedText, type GoodsChanges } from "../labels";
import GoodsDetail, {
  CHOICE_BUTTON_ID,
  type GoodsAction,
  type GoodsOutcome,
} from "./goods-detail";
import { GOODS_FORM_ID } from "./goods-form";
import { NEW_CHOICE_ID } from "./new-choice-form";

const LINK = "underline underline-offset-4 hover:text-gold-accent";
const BACK = "/admin/produk/barang";
const MISSING = "Barang ini sudah tidak ada. Muat ulang halaman ini.";
const REMOVED_ID = "barang-terhapus";

export default function GoodsItemView({ productId }: { productId: number }) {
  const session = useSession();
  const goods = useStaffGoods();
  const updateGoods = useUpdateGoods();
  const addChoice = useAddGoodsChoice();
  const deleteProduct = useDeleteProduct();
  const [addingChoice, setAddingChoice] = useState(false);
  const [outcome, setOutcome] = useState<GoodsOutcome | null>(null);
  const [choiceNameError, setChoiceNameError] = useState<string | null>(null);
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

  if (!isManager(role) || getHttpErrorDetails(goods.error).status === 403) {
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
          Kembali ke daftar barang
        </Link>
      </Typography>
    );
  }
  if (goods.isError && !goods.data) {
    return (
      <ViewMessage>
        Barang gagal dimuat.{" "}
        <button type="button" onClick={() => goods.refetch()} className={LINK}>
          Coba lagi
        </button>
      </ViewMessage>
    );
  }
  if (!goods.data) {
    return <ViewMessage>Memuat barang…</ViewMessage>;
  }

  const product = goods.data.find((item) => item.id === productId);

  if (!product) {
    return (
      <ViewMessage>
        Barang ini tidak ditemukan. Mungkin sudah dihapus.{" "}
        <Link href={BACK} className={LINK}>
          Kembali ke daftar barang
        </Link>
      </ViewMessage>
    );
  }

  const busy =
    updateGoods.isPending || addChoice.isPending || deleteProduct.isPending;

  const finish = (action: GoodsAction, text: string, focus: string) => {
    flushSync(() => {
      setAddingChoice(false);
      setChoiceNameError(null);
      setOutcome({ action, text });
    });
    document.querySelector<HTMLElement>(focus)?.focus();
  };

  const fail = (action: GoodsAction, error: unknown, fallback: string) => {
    setOutcome({
      action,
      text: productErrorMessage(error, fallback, MISSING),
      failed: true,
    });
    if (getHttpErrorDetails(error).status === 404) {
      void goods.refetch();
    }
  };

  const save = (changes: GoodsChanges) => {
    const submit = `#${GOODS_FORM_ID} button[type="submit"]`;

    if (busy) {
      return;
    }
    if (changes.name === undefined && changes.choices.length === 0) {
      finish("goods", `${product.name} tidak berubah.`, submit);
      return;
    }

    setOutcome(null);
    updateGoods.mutate(
      { productId: product.id, ...changes },
      {
        onSuccess: ({ nameError, refreshed }) => {
          if (nameError) {
            setOutcome({
              action: "goods",
              text: `Harga dan pilihannya tersimpan. ${siteNote(refreshed)} Namanya gagal disimpan. ${productErrorMessage(nameError, "Coba simpan lagi.", MISSING)}`,
              failed: true,
            });
            return;
          }
          finish(
            "goods",
            `${goodsSavedText(product, changes)} ${siteNote(refreshed)}`,
            submit,
          );
        },
        onError: (error) =>
          fail("goods", error, "Perubahan gagal disimpan. Coba lagi."),
      },
    );
  };

  const addChoiceTo = (values: NewChoiceValues) => {
    if (busy) {
      return;
    }
    setOutcome(null);
    setChoiceNameError(null);
    addChoice.mutate(
      { productId: product.id, values },
      {
        onSuccess: ({ refreshed }) => {
          const added = `Tersimpan. Pilihan ${values.label} ditambahkan ke ${product.name}`;
          const renamed = values.existingLabel
            ? ` Pilihan yang sudah ada sekarang bernama ${values.existingLabel}.`
            : "";

          finish(
            "choice",
            !values.sold
              ? `${added}, belum dijual di website.${renamed && `${renamed} ${siteNote(refreshed)}`}`
              : values.stock === 0
                ? `${added} tanpa stok, jadi belum bisa dibeli.${renamed} ${siteNote(refreshed)}`
                : `${added}${values.stock === undefined ? "" : ` dengan stok ${values.stock}`}.${renamed} ${siteNote(refreshed)}`,
            `#${CHOICE_BUTTON_ID}`,
          );
        },
        onError: (error) => {
          if (getHttpErrorDetails(error).status === 409) {
            flushSync(() => setChoiceNameError(CHOICE_TAKEN));
            document.getElementById(NEW_CHOICE_ID)?.focus();
            return;
          }
          fail("choice", error, "Pilihan gagal ditambahkan. Coba lagi.");
        },
      },
    );
  };

  const remove = () => {
    if (busy) {
      return;
    }
    const wasShown = product.status === "active";

    setOutcome(null);
    deleteProduct.mutate(
      { productId: product.id, shown: wasShown },
      {
        onSuccess: ({ refreshed }) => {
          flushSync(() =>
            setRemoved(
              wasShown
                ? `${product.name} sudah dihapus. ${siteNote(refreshed)}`
                : `${product.name} sudah dihapus.`,
            ),
          );
          document.getElementById(REMOVED_ID)?.focus();
        },
        onError: (error) =>
          fail("remove", error, "Barang gagal dihapus. Coba lagi."),
      },
    );
  };

  return (
    <>
      <Typography as="h1" variant="title">
        {product.name}
      </Typography>
      {goods.isError && (
        <Typography variant="caption" className="mt-3 text-destructive">
          Gagal memuat ulang. Data di bawah mungkin sudah berubah.
        </Typography>
      )}
      <Typography role="status" className="sr-only">
        {outcome && !outcome.failed ? outcome.text : ""}
      </Typography>
      <GoodsDetail
        product={product}
        addingChoice={addingChoice}
        onAddingChoice={(adding) => {
          setAddingChoice(adding);
          setOutcome(null);
          setChoiceNameError(null);
        }}
        saving={
          updateGoods.isPending
            ? "goods"
            : addChoice.isPending
              ? "choice"
              : deleteProduct.isPending
                ? "remove"
                : null
        }
        outcome={outcome}
        choiceNameError={choiceNameError}
        onSave={save}
        onAddChoice={addChoiceTo}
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
