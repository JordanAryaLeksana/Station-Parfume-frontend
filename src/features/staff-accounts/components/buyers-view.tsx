"use client";

import type * as React from "react";
import { useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { cn } from "cn";

import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSession } from "@/features/auth/api";
import { isManager, isStaff } from "@/features/auth/roles";
import { getHttpErrorDetails } from "@/lib/axios";

import { BUYER_LIMIT, useBuyers } from "../api";
import AccountList, { DoneNote } from "./account-list";
import AccountPanel from "./account-panel";
import { useAccountPanel } from "./use-account-panel";

const LINK = "underline underline-offset-4 hover:text-gold-accent";
const SEARCH_ID = "akun-cari";

export default function BuyersView() {
  const session = useSession();
  const [draft, setDraft] = useState("");
  const [search, setSearch] = useState("");
  const buyers = useBuyers({ search });
  const panel = useAccountPanel(SEARCH_ID);

  if (session.isPending) {
    return <ViewMessage>Memuat…</ViewMessage>;
  }
  if (!session.data) {
    return (
      <ViewMessage>
        Masuk dulu dengan akun staf.{" "}
        <Link href="/login?next=/admin/akun" className={LINK}>
          Masuk
        </Link>
      </ViewMessage>
    );
  }

  const role = session.data.user.role;

  if (!isManager(role) || getHttpErrorDetails(buyers.error).status === 403) {
    return isStaff(role) ? (
      <ViewMessage>
        Akun ini tidak punya akses ke halaman akun.{" "}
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

  const accounts = buyers.data ?? [];
  const openAccount = accounts.find((account) => account.id === panel.openId);
  const searching = buyers.isFetching && buyers.isPlaceholderData;
  const full = accounts.length === BUYER_LIMIT;

  const find = (value: string) => {
    setDraft(value);
    setSearch(value);
    panel.close();
  };

  return (
    <div className="mt-8 max-w-5xl">
      <form
        role="search"
        className="flex max-w-xl gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          find(draft.trim());
        }}
      >
        <Input
          id={SEARCH_ID}
          type="search"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          aria-label="Cari pembeli"
          placeholder="Nama atau email pembeli"
        />
        <Button type="submit" variant="line" className="h-12 px-5">
          Cari
        </Button>
      </form>
      {search && (
        <Typography variant="caption" className="mt-2 text-muted-foreground">
          Hasil untuk “{search}”.{" "}
          <button
            type="button"
            onClick={() => {
              flushSync(() => find(""));
              document.getElementById(SEARCH_ID)?.focus();
            }}
            className={LINK}
          >
            Hapus pencarian
          </button>
        </Typography>
      )}

      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3">
        {buyers.data && buyers.isError ? (
          <Typography variant="caption" className="text-destructive">
            Gagal memuat ulang. Data di bawah mungkin sudah berubah.
          </Typography>
        ) : (
          <Typography
            variant="caption"
            className="text-muted-foreground tabular-nums"
          >
            {searching
              ? "Mencari…"
              : !buyers.data
                ? buyers.isError
                  ? "Pembeli belum termuat"
                  : "Memuat pembeli…"
                : full
                  ? search
                    ? `${BUYER_LIMIT} pembeli pertama yang cocok. Persempit pencarian kalau yang dicari tidak ada.`
                    : `${BUYER_LIMIT} pembeli terbaru. Cari dengan nama atau email untuk menemukan yang lain.`
                  : `${accounts.length} pembeli`}
          </Typography>
        )}
        {buyers.data && (
          <button
            type="button"
            disabled={buyers.isFetching}
            onClick={() => void buyers.refetch()}
            className={cn(LINK, "text-sm disabled:no-underline")}
          >
            {buyers.isFetching ? "Memuat ulang…" : "Muat ulang"}
          </button>
        )}
      </div>

      <Typography role="status" className="sr-only">
        {panel.done?.text ?? ""}
      </Typography>
      {panel.done?.accountId === null && (
        <DoneNote className="mt-4">{panel.done.text}</DoneNote>
      )}

      {buyers.isError && !buyers.data ? (
        <ViewMessage>
          Pembeli gagal dimuat.{" "}
          <button
            type="button"
            onClick={() => buyers.refetch()}
            className={LINK}
          >
            Coba lagi
          </button>
        </ViewMessage>
      ) : !buyers.data ? (
        <ul aria-hidden className="mt-4 border-t border-border">
          {[0, 1, 2, 3, 4].map((row) => (
            <li
              key={row}
              className="flex flex-col gap-2 border-b border-border py-4"
            >
              <span className="block h-4 w-48 max-w-[60%] bg-muted motion-safe:animate-pulse" />
              <span className="block h-3 w-56 max-w-[70%] bg-muted motion-safe:animate-pulse" />
            </li>
          ))}
        </ul>
      ) : accounts.length === 0 ? (
        <ViewMessage>
          {search
            ? `Tidak ada pembeli yang cocok dengan “${search}”.`
            : "Belum ada pembeli yang mendaftar."}
        </ViewMessage>
      ) : (
        <AccountList
          accounts={accounts}
          openId={panel.openId}
          onToggle={panel.toggle}
          done={panel.done}
          panel={
            openAccount && (
              <AccountPanel
                account={openAccount}
                open={panel.action}
                onOpen={panel.openAction}
                saving={panel.saving}
                error={panel.error}
                onPassword={(password) =>
                  panel.savePassword(openAccount, password)
                }
                onDelete={() => panel.remove(openAccount)}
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
