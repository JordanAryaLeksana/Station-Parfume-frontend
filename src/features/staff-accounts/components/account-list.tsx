"use client";

import type * as React from "react";
import { CheckIcon, ChevronDownIcon } from "lucide-react";
import { cn } from "cn";

import Typography from "@/components/shared/typography";
import { formatDate } from "@/lib/format";

import { accountRowButtonId, roleLabel } from "../labels";
import type { StaffAccount } from "../types";

type AccountListProps = {
  accounts: StaffAccount[];
  showRole?: boolean;
  currentUserId?: string | null;
  openId?: number | null;
  onToggle: (accountId: number) => void;
  done?: AccountDone | null;
  panel?: React.ReactNode;
};

export type AccountDone = { accountId: number | null; text: string };

const COLUMNS =
  "min-[720px]:grid min-[720px]:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_8rem_7rem_1rem] min-[720px]:items-baseline min-[720px]:gap-x-4";

export function DoneNote({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Typography
      variant="caption"
      className={cn("flex items-start gap-2", className)}
    >
      <CheckIcon
        aria-hidden
        className="mt-0.5 size-3.5 shrink-0 text-gold-accent"
        strokeWidth={2}
      />
      {children}
    </Typography>
  );
}

export default function AccountList({
  accounts,
  showRole = false,
  currentUserId = null,
  openId = null,
  onToggle,
  done,
  panel,
}: AccountListProps) {
  return (
    <div className="mt-4">
      <div
        aria-hidden
        className={cn("hidden border-b border-border pb-2", COLUMNS)}
      >
        {["Nama", "Email", showRole ? "Peran" : "Pesanan", "Terdaftar"].map(
          (title) => (
            <Typography
              key={title}
              as="span"
              variant="label"
              className="text-muted-foreground"
            >
              {title}
            </Typography>
          ),
        )}
      </div>
      <ul className="border-t border-border min-[720px]:border-t-0">
        {accounts.map((account) => {
          const open = openId === account.id;
          const panelId = `akun-panel-${account.id}`;

          return (
            <li key={account.id} className="border-b border-border">
              <button
                type="button"
                id={accountRowButtonId(account.id)}
                aria-expanded={open}
                aria-controls={open ? panelId : undefined}
                onClick={() => onToggle(account.id)}
                className={cn(
                  "group flex w-full items-center gap-3 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  COLUMNS,
                )}
              >
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-3">
                    <Typography
                      as="span"
                      variant="body"
                      className="min-w-0 font-semibold wrap-break-word transition-colors group-hover:text-gold-accent"
                    >
                      {account.name}
                    </Typography>
                    {showRole && (
                      <Typography
                        as="span"
                        variant="label"
                        className="shrink-0 text-muted-foreground min-[720px]:hidden"
                      >
                        <span className="sr-only">, </span>
                        {roleLabel(account.role)}
                      </Typography>
                    )}
                  </span>
                  <Typography
                    as="span"
                    variant="caption"
                    className="block wrap-break-word text-muted-foreground min-[720px]:hidden"
                  >
                    <span className="sr-only">, </span>
                    {account.email}
                  </Typography>
                  {String(account.id) === currentUserId && (
                    <Typography
                      as="span"
                      variant="caption"
                      className="block text-muted-foreground"
                    >
                      <span className="sr-only">, </span>
                      Akun kamu
                    </Typography>
                  )}
                </span>
                <Typography
                  as="span"
                  variant="caption"
                  className="hidden min-w-0 wrap-break-word text-muted-foreground min-[720px]:block"
                >
                  <span className="sr-only">, </span>
                  {account.email}
                </Typography>
                <Typography
                  as="span"
                  variant="caption"
                  className="hidden tabular-nums min-[720px]:block"
                >
                  <span className="sr-only">, </span>
                  {showRole ? (
                    roleLabel(account.role)
                  ) : (
                    <>
                      {account.order_count} pesanan
                      {account.open_order_count > 0 && (
                        <span className="block text-muted-foreground">
                          {account.open_order_count} belum selesai
                        </span>
                      )}
                    </>
                  )}
                </Typography>
                <Typography
                  as="span"
                  variant="caption"
                  className="hidden text-muted-foreground tabular-nums min-[720px]:block"
                >
                  <span className="sr-only">, terdaftar </span>
                  {formatDate(account.created_at)}
                </Typography>
                <ChevronDownIcon
                  aria-hidden
                  className={cn(
                    "size-4 shrink-0 text-muted-foreground motion-safe:transition-transform",
                    open && "rotate-180",
                  )}
                  strokeWidth={1.5}
                />
              </button>
              {done?.accountId === account.id && !open && (
                <DoneNote className="pt-1 pb-3">{done.text}</DoneNote>
              )}
              {open && (
                <div id={panelId} className="pb-6">
                  {panel}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
