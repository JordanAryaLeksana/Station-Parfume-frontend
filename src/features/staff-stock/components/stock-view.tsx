"use client";

import type * as React from "react";
import { useState } from "react";
import Link from "next/link";
import { cn } from "cn";

import Typography from "@/components/shared/typography";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { useSession } from "@/features/auth/api";
import { isManager, isStaff } from "@/features/auth/roles";
import { siteNote } from "@/features/catalog/api";
import { getHttpErrorDetails } from "@/lib/axios";

import {
  stockErrorMessage,
  useAdjustStock,
  useStockMovements,
  useStockProducts,
  type AdjustStockInput,
} from "../api";
import {
  countStock,
  groupStock,
  offSaleReason,
  rowButtonId,
  variantTitle,
} from "../labels";
import StockHistory from "./stock-history";
import StockList, { type StockDone } from "./stock-list";

const LINK = "underline underline-offset-4 hover:text-gold-accent";

export default function StockView() {
  const session = useSession();
  const stock = useStockProducts();
  const adjust = useAdjustStock();
  const [search, setSearch] = useState("");
  const [onlyOut, setOnlyOut] = useState(false);
  const [openId, setOpenId] = useState<number | null>(null);
  const [done, setDone] = useState<StockDone | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (session.isPending) {
    return <ViewMessage>Memuat…</ViewMessage>;
  }
  if (!session.data) {
    return (
      <ViewMessage>
        Masuk dulu dengan akun staf.{" "}
        <Link href="/login?next=/admin/stok" className={LINK}>
          Masuk
        </Link>
      </ViewMessage>
    );
  }

  const role = session.data.user.role;

  if (!isManager(role) || getHttpErrorDetails(stock.error).status === 403) {
    return isStaff(role) ? (
      <ViewMessage>
        Akun ini tidak punya akses ke halaman stok.{" "}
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

  const products = stock.data ?? [];
  const totals = countStock(products);
  const groups = groupStock(products, {
    search,
    onlyOut,
    keepId: done?.variantId,
  });

  const closeRows = () => {
    setOpenId(null);
    setErrorMessage(null);
    setDone(null);
  };

  const toggle = (variantId: number) => {
    if (adjust.isPending) {
      return;
    }
    setOpenId(openId === variantId ? null : variantId);
    setErrorMessage(null);
    setDone(null);
  };

  const submit = (input: AdjustStockInput) => {
    const product = products.find((candidate) =>
      candidate.variants.some((variant) => variant.id === input.variantId),
    );
    const variant = product?.variants.find(
      (candidate) => candidate.id === input.variantId,
    );

    setErrorMessage(null);
    setDone(null);
    adjust.mutate(input, {
      onSuccess: ({ level, refreshed }) => {
        const name =
          product && variant ? variantTitle(product, variant) : "barang ini";
        const saved = `Tersimpan. Stok ${name} sekarang ${level.stock}.`;

        setOpenId(null);
        setDone({
          variantId: level.variant_id,
          text:
            level.stock === variant?.stock
              ? `Stok ${name} tidak berubah, tetap ${level.stock}.`
              : product && variant && !offSaleReason(product, variant)
                ? `${saved} ${siteNote(refreshed)}`
                : saved,
        });
        document.getElementById(rowButtonId(level.variant_id))?.focus();
      },
      onError: (error) => {
        setErrorMessage(
          stockErrorMessage(error, "Stok gagal disimpan. Coba lagi."),
        );
        if (getHttpErrorDetails(error).status === 400) {
          void stock.refetch();
        }
      },
    });
  };

  return (
    <div className="mt-8 max-w-5xl">
      <div className="flex flex-col gap-3 min-[560px]:flex-row min-[560px]:items-center min-[560px]:gap-6">
        <Input
          type="search"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            closeRows();
          }}
          aria-label="Cari barang"
          placeholder="Cari nama barang atau pilihannya"
          className="min-[560px]:max-w-sm"
        />
        <label className="flex min-h-11 cursor-pointer items-center gap-3">
          <Checkbox
            checked={onlyOut}
            onChange={(event) => {
              setOnlyOut(event.target.checked);
              closeRows();
            }}
          />
          <Typography as="span" variant="body">
            Hanya yang habis
          </Typography>
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3">
        {stock.data && stock.isError ? (
          <Typography variant="caption" className="text-destructive">
            Gagal memuat ulang. Angka di bawah mungkin sudah berubah.
          </Typography>
        ) : (
          <Typography
            variant="caption"
            className="text-muted-foreground tabular-nums"
          >
            {stock.data
              ? `${totals.variants} pilihan dari ${totals.products} produk · ${totals.out} habis`
              : stock.isError
                ? "Stok belum termuat"
                : "Memuat stok…"}
          </Typography>
        )}
        {stock.data && (
          <button
            type="button"
            disabled={stock.isFetching}
            onClick={() => void stock.refetch()}
            className={cn(LINK, "text-sm disabled:no-underline")}
          >
            {stock.isFetching ? "Memuat ulang…" : "Muat ulang"}
          </button>
        )}
      </div>

      <Typography role="status" className="sr-only">
        {done?.text ?? ""}
      </Typography>

      {stock.isError && !stock.data ? (
        <ViewMessage>
          Stok gagal dimuat.{" "}
          <button
            type="button"
            onClick={() => stock.refetch()}
            className={LINK}
          >
            Coba lagi
          </button>
        </ViewMessage>
      ) : !stock.data ? (
        <ul aria-hidden className="mt-4 border-t border-border">
          {[0, 1, 2, 3, 4].map((row) => (
            <li
              key={row}
              className="flex items-center justify-between gap-4 border-b border-border py-4"
            >
              <span className="block h-4 w-48 max-w-[60%] bg-muted motion-safe:animate-pulse" />
              <span className="block h-4 w-10 bg-muted motion-safe:animate-pulse" />
            </li>
          ))}
        </ul>
      ) : products.length === 0 ? (
        <ViewMessage>
          Belum ada barang yang stoknya dihitung. Barang jadi seperti botol atau
          parfum mobil muncul di sini setelah ditambahkan ke katalog.
        </ViewMessage>
      ) : groups.length === 0 ? (
        <ViewMessage>
          {search.trim()
            ? `Tidak ada barang${onlyOut ? " habis" : ""} yang cocok dengan “${search.trim()}”.`
            : "Tidak ada yang habis. Semua barang masih punya stok."}
        </ViewMessage>
      ) : (
        <StockList
          groups={groups}
          openId={openId}
          onToggle={toggle}
          pending={adjust.isPending}
          errorMessage={errorMessage}
          done={done}
          onSubmit={submit}
          history={
            openId !== null && (
              <OpenRowHistory
                variantId={openId}
                currentUserId={session.data.user.id}
              />
            )
          }
        />
      )}
    </div>
  );
}

function OpenRowHistory({
  variantId,
  currentUserId,
}: {
  variantId: number;
  currentUserId: string;
}) {
  const movements = useStockMovements(variantId);

  return (
    <StockHistory
      movements={movements.data}
      failed={movements.isError}
      onRetry={() => void movements.refetch()}
      currentUserId={currentUserId}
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
