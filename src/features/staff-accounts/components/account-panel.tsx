"use client";

import type * as React from "react";
import { flushSync } from "react-dom";

import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import { formatDateTime } from "@/lib/format";

import { ordersText, signInText } from "../labels";
import type { StaffAccount } from "../types";
import PasswordForm, { PASSWORD_START_ID } from "./password-form";

const PASSWORD_BUTTON_ID = "akun-sandi-buka";
const DELETE_BUTTON_ID = "akun-hapus-buka";
const DELETE_QUESTION_ID = "akun-hapus-tanya";

const BUYER_DELETE_LINES = [
  "Akun ini tidak bisa masuk lagi dan keluar dari semua perangkat.",
  "Nama, email, nomor HP, dan fotonya dihapus untuk selamanya. Isi tasnya ikut dihapus.",
  "Pesanan dan pembayarannya tetap tersimpan sebagai catatan toko.",
  "Email ini bisa dipakai mendaftar lagi sebagai akun baru, tanpa riwayat pesanan yang lama.",
];

const STAFF_DELETE_LINES = [
  "Akun ini tidak bisa masuk lagi ke halaman staf dan keluar dari semua perangkat.",
  "Catatan stok dan pesanan yang pernah ia kerjakan tetap ada.",
  "Emailnya bisa dipakai lagi untuk akun baru.",
];

export type AccountAction = "password" | "delete";

type AccountPanelProps = {
  account: StaffAccount;
  locked?: boolean;
  open?: AccountAction | null;
  onOpen?: (action: AccountAction | null) => void;
  saving?: AccountAction | null;
  error?: { action: AccountAction; message: string } | null;
  onPassword: (password: string) => void;
  onDelete: () => void;
};

export default function AccountPanel({
  account,
  locked = false,
  open = null,
  onOpen,
  saving = null,
  error = null,
  onPassword,
  onDelete,
}: AccountPanelProps) {
  const buyer = account.role === "user";
  const google = account.provider === "google";
  const busy = saving !== null;

  return (
    <div className="grid min-[1180px]:grid-cols-[20rem_minmax(0,1fr)] min-[1180px]:gap-x-12">
      <dl className="grid content-start gap-x-6 gap-y-4 min-[560px]:grid-cols-[9rem_1fr]">
        <Fact term="Terdaftar">{formatDateTime(account.created_at)}</Fact>
        <Fact term="Masuk dengan">{signInText(account)}</Fact>
        {buyer && <Fact term="Pesanan">{ordersText(account)}</Fact>}
      </dl>
      <div className="min-[1180px]:*:first:pt-0">
        {locked ? (
          <Section>
            <Typography variant="body" className="text-muted-foreground">
              Akun pemilik tidak bisa diubah atau dihapus dari halaman ini.
            </Typography>
          </Section>
        ) : (
          <>
            <Section>
              {open === "password" ? (
                <PasswordForm
                  name={account.name}
                  pending={saving === "password"}
                  errorMessage={
                    error?.action === "password" ? error.message : null
                  }
                  onSubmit={onPassword}
                  onClose={() => {
                    flushSync(() => onOpen?.(null));
                    document.getElementById(PASSWORD_BUTTON_ID)?.focus();
                  }}
                />
              ) : (
                <Block
                  title="Kata sandi"
                  text={
                    google
                      ? "Akun ini masuk dengan Google, jadi tidak memakai kata sandi."
                      : buyer
                        ? "Untuk pembeli yang lupa kata sandinya. Kamu membuat kata sandi baru, lalu menyampaikannya ke pembeli."
                        : "Untuk staf yang lupa kata sandinya. Kamu membuat kata sandi baru, lalu menyampaikannya ke orangnya."
                  }
                >
                  {!google && (
                    <Button
                      type="button"
                      id={PASSWORD_BUTTON_ID}
                      variant="line"
                      size="atelier"
                      className="shrink-0"
                      disabled={busy}
                      onClick={() => {
                        flushSync(() => onOpen?.("password"));
                        document.getElementById(PASSWORD_START_ID)?.focus();
                      }}
                    >
                      Buat kata sandi baru
                    </Button>
                  )}
                </Block>
              )}
            </Section>
            <Section>
              {open === "delete" ? (
                <div
                  id={DELETE_QUESTION_ID}
                  role="group"
                  tabIndex={-1}
                  aria-labelledby="akun-hapus-judul"
                  aria-describedby="akun-hapus-akibat"
                  className="flex flex-col gap-3 outline-none"
                >
                  <Typography
                    id="akun-hapus-judul"
                    variant="body"
                    className="font-semibold"
                  >
                    Hapus akun {buyer ? account.email : account.name}? Ini tidak
                    bisa dibatalkan.
                  </Typography>
                  <div id="akun-hapus-akibat" className="flex flex-col gap-3">
                    <ul className="flex list-disc flex-col gap-1 pl-5">
                      {(buyer ? BUYER_DELETE_LINES : STAFF_DELETE_LINES).map(
                        (line) => (
                          <Typography as="li" key={line} variant="body">
                            {line}
                          </Typography>
                        ),
                      )}
                    </ul>
                    {buyer && account.open_order_count > 0 && (
                      <Typography variant="body" className="font-semibold">
                        Akun ini masih punya {account.open_order_count} pesanan
                        yang belum selesai. Setelah dihapus, pembeli tidak bisa
                        lagi membukanya di website.
                      </Typography>
                    )}
                  </div>
                  <div className="flex flex-col gap-3 pt-2 min-[560px]:flex-row">
                    <Button
                      type="button"
                      variant="line"
                      size="atelier"
                      disabled={busy}
                      onClick={onDelete}
                    >
                      {saving === "delete"
                        ? "Menghapus…"
                        : "Ya, hapus akun ini"}
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="atelier"
                      disabled={busy}
                      onClick={() => {
                        flushSync(() => onOpen?.(null));
                        document.getElementById(DELETE_BUTTON_ID)?.focus();
                      }}
                    >
                      Tidak jadi
                    </Button>
                  </div>
                  {error?.action === "delete" && (
                    <Typography
                      role="alert"
                      variant="caption"
                      className="text-destructive"
                    >
                      {error.message}
                    </Typography>
                  )}
                </div>
              ) : (
                <Block
                  title="Hapus akun"
                  text={
                    buyer
                      ? "Atas permintaan pembeli. Akunnya ditutup dan data dirinya dihapus; catatan pesanannya tetap ada."
                      : "Untuk staf yang sudah tidak bekerja di toko. Akunnya ditutup; catatan pekerjaannya tetap ada."
                  }
                >
                  <Button
                    type="button"
                    id={DELETE_BUTTON_ID}
                    variant="line"
                    size="atelier"
                    className="shrink-0"
                    disabled={busy}
                    onClick={() => {
                      flushSync(() => onOpen?.("delete"));
                      document.getElementById(DELETE_QUESTION_ID)?.focus();
                    }}
                  >
                    Hapus akun
                  </Button>
                </Block>
              )}
            </Section>
          </>
        )}
      </div>
    </div>
  );
}

function Fact({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <>
      <Typography as="dt" variant="caption" className="text-muted-foreground">
        {term}
      </Typography>
      <Typography as="dd" variant="body" className="-mt-3 min-[560px]:mt-0">
        {children}
      </Typography>
    </>
  );
}

function Section({ children }: { children: React.ReactNode }) {
  return <div className="pt-6">{children}</div>;
}

function Block({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 min-[560px]:flex-row min-[560px]:items-center min-[560px]:justify-between min-[560px]:gap-6">
      <div className="min-w-0">
        <Typography variant="label">{title}</Typography>
        <Typography variant="body" className="mt-1">
          {text}
        </Typography>
      </div>
      {children}
    </div>
  );
}
