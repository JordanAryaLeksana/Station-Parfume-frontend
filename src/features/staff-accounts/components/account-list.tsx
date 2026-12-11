"use client";

import type * as React from "react";
import { CheckIcon, ChevronDownIcon } from "lucide-react";
import { cn } from "cn";

import Typography from "@/components/shared/typography";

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
    <ul className="mt-4 border-t border-border">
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
              className="group flex w-full items-center gap-3 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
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
                      className="shrink-0 text-muted-foreground"
                    >
                      <span className="sr-only">, </span>
                      {roleLabel(account.role)}
                    </Typography>
                  )}
                </span>
                <Typography
                  as="span"
                  variant="caption"
                  className="block wrap-break-word text-muted-foreground"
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
  );
}
