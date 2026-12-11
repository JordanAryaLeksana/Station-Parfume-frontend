"use client";

import { useState } from "react";
import { flushSync } from "react-dom";

import {
  accountErrorMessage,
  useDeleteAccount,
  useSetAccountPassword,
} from "../api";
import { accountRowButtonId } from "../labels";
import type { StaffAccount } from "../types";
import type { AccountDone } from "./account-list";
import type { AccountAction } from "./account-panel";

export function useAccountPanel(focusAfterDeleteId: string) {
  const setPassword = useSetAccountPassword();
  const removeAccount = useDeleteAccount();
  const [openId, setOpenId] = useState<number | null>(null);
  const [action, setAction] = useState<AccountAction | null>(null);
  const [done, setDone] = useState<AccountDone | null>(null);
  const [error, setError] = useState<{
    action: AccountAction;
    message: string;
  } | null>(null);
  const saving: AccountAction | null = setPassword.isPending
    ? "password"
    : removeAccount.isPending
      ? "delete"
      : null;

  const close = (note: AccountDone | null = null) => {
    setOpenId(null);
    setAction(null);
    setError(null);
    setDone(note);
  };

  const toggle = (accountId: number) => {
    if (saving !== null) {
      return;
    }
    flushSync(() => {
      setOpenId(openId === accountId ? null : accountId);
      setAction(null);
      setError(null);
      setDone(null);
    });
  };

  const openAction = (next: AccountAction | null) => {
    setAction(next);
    setError(null);
  };

  const savePassword = (account: StaffAccount, password: string) => {
    setError(null);
    setDone(null);
    setPassword.mutate(
      { accountId: account.id, password },
      {
        onSuccess: () => {
          flushSync(() =>
            close({
              accountId: account.id,
              text: `Tersimpan. Kata sandi ${account.name} sudah diganti, dan akunnya keluar dari semua perangkat.`,
            }),
          );
          document.getElementById(accountRowButtonId(account.id))?.focus();
        },
        onError: (cause) =>
          setError({
            action: "password",
            message: accountErrorMessage(
              cause,
              "Kata sandi gagal disimpan. Coba lagi.",
            ),
          }),
      },
    );
  };

  const remove = (account: StaffAccount) => {
    setError(null);
    setDone(null);
    removeAccount.mutate(account.id, {
      onSuccess: () => {
        flushSync(() =>
          close({
            accountId: null,
            text: `Akun ${account.role === "user" ? account.email : account.name} sudah dihapus.`,
          }),
        );
        document.getElementById(focusAfterDeleteId)?.focus();
      },
      onError: (cause) =>
        setError({
          action: "delete",
          message: accountErrorMessage(cause, "Akun gagal dihapus. Coba lagi."),
        }),
    });
  };

  return {
    openId,
    action,
    done,
    error,
    saving,
    close,
    toggle,
    openAction,
    savePassword,
    remove,
  };
}
