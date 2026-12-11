"use client";

import type * as React from "react";
import { useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { CheckIcon } from "lucide-react";
import { cn } from "cn";

import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSession } from "@/features/auth/api";
import { isManager, isStaff } from "@/features/auth/roles";
import { siteNote, useCategories } from "@/features/catalog/api";
import { getHttpErrorDetails } from "@/lib/axios";

import {
  productErrorMessage,
  useAddGoodsChoice,
  useCreateGoods,
  useDeleteProduct,
  useStaffGoods,
  useUpdateGoods,
  type NewChoiceValues,
  type NewGoodsValues,
} from "../api";
import {
  CHOICE_TAKEN,
  filterGoods,
  goodsRowButtonId,
  goodsSavedText,
  NAME_TAKEN,
  type GoodsChanges,
} from "../labels";
import type { StaffProductDetail } from "../types";
import { GOODS_START_ID } from "./goods-form";
import GoodsList, { type GoodsDone } from "./goods-list";
import GoodsPanel, { type GoodsAction } from "./goods-panel";
import { NEW_CHOICE_ID } from "./new-choice-form";
import NewGoodsForm, { NEW_GOODS_START_ID } from "./new-goods-form";

const LINK = "underline underline-offset-4 hover:text-gold-accent";
const MISSING = "Barang ini sudah tidak ada. Muat ulang halaman ini.";
const ADD_BUTTON_ID = "barang-baru-buka";
const SEARCH_ID = "barang-cari";

export default function GoodsView() {
  const session = useSession();
  const goods = useStaffGoods();
  const categories = useCategories();
  const updateGoods = useUpdateGoods();
  const createGoods = useCreateGoods();
  const addChoice = useAddGoodsChoice();
  const deleteProduct = useDeleteProduct();
  const [search, setSearch] = useState("");
  const [openId, setOpenId] = useState<number | null>(null);
  const [done, setDone] = useState<GoodsDone | null>(null);
  const [toolDone, setToolDone] = useState<string | null>(null);
  const [panelError, setPanelError] = useState<{
    action: GoodsAction;
    message: string;
  } | null>(null);
  const [choiceNameError, setChoiceNameError] = useState<string | null>(null);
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
        <Link href="/login?next=/admin/produk/barang" className={LINK}>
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

  const all = goods.data ?? [];
  const shown = filterGoods(all, search);
  const openProduct = all.find((product) => product.id === openId);
  const busy =
    updateGoods.isPending ||
    createGoods.isPending ||
    addChoice.isPending ||
    deleteProduct.isPending;

  const closeRow = () => {
    setOpenId(null);
    setPanelError(null);
    setChoiceNameError(null);
    setDone(null);
  };

  const toggle = (productId: number) => {
    if (busy) {
      return;
    }
    flushSync(() => {
      setOpenId(openId === productId ? null : productId);
      setPanelError(null);
      setChoiceNameError(null);
      setDone(null);
      setToolDone(null);
      setAdding(false);
      setAddError(null);
    });
    if (openId !== productId) {
      document.getElementById(GOODS_START_ID)?.focus({ preventScroll: true });
    }
  };

  const finish = (productId: number, text: string) => {
    flushSync(() => {
      setOpenId(null);
      setPanelError(null);
      setChoiceNameError(null);
      setDone({ productId, text });
    });
    document.getElementById(goodsRowButtonId(productId))?.focus();
  };

  const save = (product: StaffProductDetail, changes: GoodsChanges) => {
    if (busy) {
      return;
    }
    if (changes.name === undefined && changes.choices.length === 0) {
      finish(product.id, `${product.name} tidak berubah.`);
      return;
    }

    setPanelError(null);
    setDone(null);
    updateGoods.mutate(
      { productId: product.id, ...changes },
      {
        onSuccess: ({ nameError, refreshed }) => {
          if (nameError) {
            setPanelError({
              action: "goods",
              message: `Harga dan pilihannya tersimpan. ${siteNote(refreshed)} Namanya gagal disimpan. ${productErrorMessage(nameError, "Coba simpan lagi.", MISSING)}`,
            });
            return;
          }
          finish(
            product.id,
            `${goodsSavedText(product, changes)} ${siteNote(refreshed)}`,
          );
        },
        onError: (error) => {
          setPanelError({
            action: "goods",
            message: productErrorMessage(
              error,
              "Perubahan gagal disimpan. Coba lagi.",
              MISSING,
            ),
          });
          if (getHttpErrorDetails(error).status === 404) {
            void goods.refetch();
          }
        },
      },
    );
  };

  const addChoiceTo = (
    product: StaffProductDetail,
    values: NewChoiceValues,
  ) => {
    if (busy) {
      return;
    }
    setPanelError(null);
    setChoiceNameError(null);
    setDone(null);
    addChoice.mutate(
      { productId: product.id, values },
      {
        onSuccess: ({ refreshed }) => {
          const added = `Tersimpan. Pilihan ${values.label} ditambahkan ke ${product.name}`;
          const renamed = values.existingLabel
            ? ` Pilihan yang sudah ada sekarang bernama ${values.existingLabel}.`
            : "";

          finish(
            product.id,
            !values.sold
              ? `${added}, belum dijual di website.${renamed && `${renamed} ${siteNote(refreshed)}`}`
              : values.stock === 0
                ? `${added} tanpa stok, jadi belum bisa dibeli.${renamed} ${siteNote(refreshed)}`
                : `${added}${values.stock === undefined ? "" : ` dengan stok ${values.stock}`}.${renamed} ${siteNote(refreshed)}`,
          );
        },
        onError: (error) => {
          if (getHttpErrorDetails(error).status === 409) {
            flushSync(() => setChoiceNameError(CHOICE_TAKEN));
            document.getElementById(NEW_CHOICE_ID)?.focus();
            return;
          }
          setPanelError({
            action: "choice",
            message: productErrorMessage(
              error,
              "Pilihan gagal ditambahkan. Coba lagi.",
              MISSING,
            ),
          });
          if (getHttpErrorDetails(error).status === 404) {
            void goods.refetch();
          }
        },
      },
    );
  };

  const removeGoods = (product: StaffProductDetail) => {
    if (busy) {
      return;
    }
    const wasShown = product.status === "active";

    setPanelError(null);
    setChoiceNameError(null);
    setDone(null);
    deleteProduct.mutate(
      { productId: product.id, shown: wasShown },
      {
        onSuccess: ({ refreshed }) => {
          flushSync(() => {
            setOpenId(null);
            setToolDone(
              wasShown
                ? `${product.name} sudah dihapus. ${siteNote(refreshed)}`
                : `${product.name} sudah dihapus.`,
            );
          });
          document.getElementById(SEARCH_ID)?.focus();
        },
        onError: (error) => {
          setPanelError({
            action: "remove",
            message: productErrorMessage(
              error,
              "Barang gagal dihapus. Coba lagi.",
              MISSING,
            ),
          });
          if (getHttpErrorDetails(error).status === 404) {
            void goods.refetch();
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
    document.getElementById(NEW_GOODS_START_ID)?.focus();
  };

  const stopAdding = () => {
    flushSync(() => {
      setAdding(false);
      setAddError(null);
    });
    document.getElementById(ADD_BUTTON_ID)?.focus();
  };

  const add = (values: NewGoodsValues) => {
    setAddError(null);
    createGoods.mutate(values, {
      onSuccess: ({ product, refreshed }) => {
        const text = !values.sold
          ? `Tersimpan. ${product.name} ditambahkan, belum dijual di website.`
          : values.stock === 0
            ? `Tersimpan. ${product.name} ditambahkan tanpa stok, jadi tampil dengan tanda “Stok habis”. ${siteNote(refreshed)}`
            : `Tersimpan. ${product.name} ditambahkan dengan stok ${values.stock}. ${siteNote(refreshed)}`;

        flushSync(() => {
          setAdding(false);
          setSearch("");
          setOpenId(null);
          setPanelError(null);
          setDone({ productId: product.id, text });
        });
        document.getElementById(goodsRowButtonId(product.id))?.focus();
      },
      onError: (error) => {
        if (getHttpErrorDetails(error).status === 409) {
          flushSync(() => setAddError({ name: NAME_TAKEN }));
          document.getElementById(NEW_GOODS_START_ID)?.focus();
          return;
        }
        setAddError({
          form: productErrorMessage(
            error,
            "Barang gagal ditambahkan. Coba lagi.",
          ),
        });
      },
    });
  };

  return (
    <div className="mt-8 max-w-3xl">
      <Input
        id={SEARCH_ID}
        type="search"
        value={search}
        onChange={(event) => {
          setSearch(event.target.value);
          closeRow();
        }}
        aria-label="Cari barang"
        placeholder="Cari nama barang atau pilihan"
        className="min-[560px]:max-w-sm"
      />

      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3">
        {goods.data && goods.isError ? (
          <Typography variant="caption" className="text-destructive">
            Gagal memuat ulang. Data di bawah mungkin sudah berubah.
          </Typography>
        ) : (
          <Typography
            variant="caption"
            className="text-muted-foreground tabular-nums"
          >
            {goods.data
              ? `${all.length} barang`
              : goods.isError
                ? "Barang belum termuat"
                : "Memuat barang…"}
          </Typography>
        )}
        {goods.data && (
          <button
            type="button"
            disabled={goods.isFetching}
            onClick={() => void goods.refetch()}
            className={cn(LINK, "text-sm disabled:no-underline")}
          >
            {goods.isFetching ? "Memuat ulang…" : "Muat ulang"}
          </button>
        )}
      </div>

      <Typography role="status" className="sr-only">
        {done?.text ?? toolDone ?? ""}
      </Typography>

      {goods.data &&
        (!adding ? (
          <>
            <div className="mt-6 flex flex-col min-[560px]:flex-row">
              <Button
                type="button"
                id={ADD_BUTTON_ID}
                variant="line"
                size="atelier"
                onClick={startAdding}
              >
                Tambah barang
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
        ) : categories.data ? (
          <NewGoodsForm
            categories={categories.data}
            pending={createGoods.isPending}
            nameError={addError?.name}
            errorMessage={addError?.form}
            onSubmit={add}
            onClose={stopAdding}
          />
        ) : (
          <ViewMessage>
            {categories.isError
              ? "Kategori gagal dimuat. "
              : "Memuat kategori… "}
            {categories.isError && (
              <>
                <button
                  type="button"
                  onClick={() => void categories.refetch()}
                  className={LINK}
                >
                  Coba lagi
                </button>{" "}
              </>
            )}
            <button
              type="button"
              id={NEW_GOODS_START_ID}
              onClick={stopAdding}
              className={LINK}
            >
              Tutup
            </button>
          </ViewMessage>
        ))}

      {goods.isError && !goods.data ? (
        <ViewMessage>
          Barang gagal dimuat.{" "}
          <button
            type="button"
            onClick={() => goods.refetch()}
            className={LINK}
          >
            Coba lagi
          </button>
        </ViewMessage>
      ) : !goods.data ? (
        <ul aria-hidden className="mt-4 border-t border-border">
          {[0, 1, 2, 3, 4].map((row) => (
            <li
              key={row}
              className="flex flex-col gap-2 border-b border-border py-4"
            >
              <span className="block h-4 w-48 max-w-[60%] bg-muted motion-safe:animate-pulse" />
              <span className="block h-3 w-32 max-w-[40%] bg-muted motion-safe:animate-pulse" />
            </li>
          ))}
        </ul>
      ) : all.length === 0 ? (
        <ViewMessage>
          Belum ada barang jadi di katalog. Tambahkan lewat “Tambah barang” di
          atas.
        </ViewMessage>
      ) : shown.length === 0 ? (
        <ViewMessage>
          Tidak ada barang yang cocok dengan “{search.trim()}”.
        </ViewMessage>
      ) : (
        <GoodsList
          goods={shown}
          openId={openId}
          onToggle={toggle}
          done={done}
          panel={
            openProduct && (
              <GoodsPanel
                key={openProduct.id}
                product={openProduct}
                saving={
                  updateGoods.isPending
                    ? "goods"
                    : addChoice.isPending
                      ? "choice"
                      : deleteProduct.isPending
                        ? "remove"
                        : null
                }
                error={panelError}
                choiceNameError={choiceNameError}
                onSave={(changes) => save(openProduct, changes)}
                onAddChoice={(values) => addChoiceTo(openProduct, values)}
                onRemove={() => removeGoods(openProduct)}
                onFormChange={() => {
                  setPanelError(null);
                  setChoiceNameError(null);
                }}
                onClose={() => {
                  closeRow();
                  document
                    .getElementById(goodsRowButtonId(openProduct.id))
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

function ViewMessage({ children }: { children: React.ReactNode }) {
  return (
    <Typography role="status" className="mt-8 text-muted-foreground">
      {children}
    </Typography>
  );
}
