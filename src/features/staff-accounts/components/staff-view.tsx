"use client";

import type * as React from "react";
import { useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { cn } from "cn";

import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import { useSession } from "@/features/auth/api";
import { isManager, isStaff } from "@/features/auth/roles";
import { getHttpErrorDetails } from "@/lib/axios";

import {
  accountErrorMessage,
  useCreateStaffAccount,
  useStaffAccounts,
  type NewStaffValues,
} from "../api";
import { accountRowButtonId } from "../labels";
import AccountList, { DoneNote } from "./account-list";
import AccountPanel from "./account-panel";
import NewStaffForm, { NEW_STAFF_START_ID } from "./new-staff-form";
import { useAccountPanel } from "./use-account-panel";

const LINK = "underline underline-offset-4 hover:text-gold-accent";
const ADD_BUTTON_ID = "akun-staf-tambah";

export default function StaffView() {
  const session = useSession();
  const staff = useStaffAccounts();
  const createStaff = useCreateStaffAccount();
  const panel = useAccountPanel(ADD_BUTTON_ID);
  const [adding, setAdding] = useState(false);
  const [addError, setAddError] = useState<string | null>(null);

  if (session.isPending) {
    return <ViewMessage>Memuat…</ViewMessage>;
  }
  if (!session.data) {
    return (
      <ViewMessage>
        Masuk dulu dengan akun staf.{" "}
        <Link href="/login?next=/admin/akun/staf" className={LINK}>
          Masuk
        </Link>
      </ViewMessage>
    );
  }

  const { role, id: currentUserId } = session.data.user;

  if (role !== "owner" || getHttpErrorDetails(staff.error).status === 403) {
    return isManager(role) ? (
      <ViewMessage>
        Hanya pemilik yang bisa mengelola akun staf.{" "}
        <Link href="/admin/akun" className={LINK}>
          Kembali ke akun pembeli
        </Link>
      </ViewMessage>
    ) : isStaff(role) ? (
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

  const accounts = staff.data ?? [];
  const openAccount = accounts.find((account) => account.id === panel.openId);

  const closeAdd = () => {
    flushSync(() => {
      setAdding(false);
      setAddError(null);
    });
    document.getElementById(ADD_BUTTON_ID)?.focus();
  };

  const add = (values: NewStaffValues) => {
    setAddError(null);
    createStaff.mutate(values, {
      onSuccess: (created) => {
        flushSync(() => {
          setAdding(false);
          panel.close({
            accountId: created.id,
            text: `Tersimpan. ${created.name} sekarang bisa masuk ke halaman staf dengan email ${created.email}.`,
          });
        });
        document.getElementById(accountRowButtonId(created.id))?.focus();
      },
      onError: (error) =>
        setAddError(
          accountErrorMessage(error, "Admin gagal ditambahkan. Coba lagi."),
        ),
    });
  };

  return (
    <div className="mt-8 max-w-5xl">
      {adding ? (
        <NewStaffForm
          pending={createStaff.isPending}
          errorMessage={addError}
          onSubmit={add}
          onClose={closeAdd}
        />
      ) : (
        <Button
          type="button"
          id={ADD_BUTTON_ID}
          variant="line"
          size="atelier"
          className="w-full min-[560px]:w-auto"
          disabled={panel.saving !== null}
          onClick={() => {
            flushSync(() => {
              setAdding(true);
              panel.close();
            });
            document.getElementById(NEW_STAFF_START_ID)?.focus();
          }}
        >
          Tambah admin
        </Button>
      )}

      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3">
        {staff.data && staff.isError ? (
          <Typography variant="caption" className="text-destructive">
            Gagal memuat ulang. Data di bawah mungkin sudah berubah.
          </Typography>
        ) : (
          <Typography
            variant="caption"
            className="text-muted-foreground tabular-nums"
          >
            {staff.data
              ? `${accounts.length} akun staf`
              : staff.isError
                ? "Akun staf belum termuat"
                : "Memuat akun staf…"}
          </Typography>
        )}
        {staff.data && (
          <button
            type="button"
            disabled={staff.isFetching}
            onClick={() => void staff.refetch()}
            className={cn(LINK, "text-sm disabled:no-underline")}
          >
            {staff.isFetching ? "Memuat ulang…" : "Muat ulang"}
          </button>
        )}
      </div>

      <Typography role="status" className="sr-only">
        {panel.done?.text ?? ""}
      </Typography>
      {panel.done?.accountId === null && (
        <DoneNote className="mt-4">{panel.done.text}</DoneNote>
      )}

      {staff.isError && !staff.data ? (
        <ViewMessage>
          Akun staf gagal dimuat.{" "}
          <button
            type="button"
            onClick={() => staff.refetch()}
            className={LINK}
          >
            Coba lagi
          </button>
        </ViewMessage>
      ) : !staff.data ? (
        <ul aria-hidden className="mt-4 border-t border-border">
          {[0, 1, 2].map((row) => (
            <li
              key={row}
              className="flex flex-col gap-2 border-b border-border py-4"
            >
              <span className="block h-4 w-48 max-w-[60%] bg-muted motion-safe:animate-pulse" />
              <span className="block h-3 w-56 max-w-[70%] bg-muted motion-safe:animate-pulse" />
            </li>
          ))}
        </ul>
      ) : (
        <AccountList
          accounts={accounts}
          showRole
          currentUserId={currentUserId}
          openId={panel.openId}
          onToggle={(accountId) => {
            if (createStaff.isPending) {
              return;
            }
            setAdding(false);
            setAddError(null);
            panel.toggle(accountId);
          }}
          done={panel.done}
          panel={
            openAccount && (
              <AccountPanel
                account={openAccount}
                open={panel.action}
                onOpen={panel.openAction}
                locked={openAccount.role === "owner"}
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
