"use client";

import type * as React from "react";
import { useState } from "react";
import Link from "next/link";

import Typography from "@/components/shared/typography";
import { useSession } from "@/features/auth/api";
import { isStaff } from "@/features/auth/roles";
import { useShippingOptions } from "@/features/order/api";
import { staffStatusLabel } from "@/features/order/status";
import { getHttpErrorDetails } from "@/lib/axios";

import {
  staffErrorMessage,
  useStaffAction,
  useStaffOrder,
  type StaffActionInput,
} from "../api";
import type { StaffAction } from "../types";
import StaffOrderDetail from "./staff-order-detail";

const LINK = "underline underline-offset-4 hover:text-gold-accent";

export default function StaffOrderView({ orderNo }: { orderNo: string }) {
  const session = useSession();
  const order = useStaffOrder(orderNo);
  const shipping = useShippingOptions();
  const action = useStaffAction();
  const [openAction, setOpenAction] = useState<StaffAction | null>(null);
  const [pendingAction, setPendingAction] = useState<StaffAction | null>(null);
  const [doneMessage, setDoneMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (session.isPending) {
    return <ViewMessage>Memuat pesanan…</ViewMessage>;
  }
  if (!session.data) {
    return (
      <ViewMessage>
        Masuk dulu dengan akun staf.{" "}
        <Link
          href={`/login?next=${encodeURIComponent(`/admin/pesanan/${orderNo}`)}`}
          className={LINK}
        >
          Masuk
        </Link>
      </ViewMessage>
    );
  }

  const status = getHttpErrorDetails(order.error).status;

  if (!isStaff(session.data.user.role) || status === 403) {
    return (
      <ViewMessage>
        Akun ini tidak punya akses ke halaman staf.{" "}
        <Link href="/akun" className={LINK}>
          Kembali ke akun
        </Link>
      </ViewMessage>
    );
  }
  if (order.isError && !order.data) {
    return status === 404 ? (
      <ViewMessage>
        Pesanan ini tidak ditemukan.{" "}
        <Link href="/admin/pesanan" className={LINK}>
          Kembali ke pesanan masuk
        </Link>
      </ViewMessage>
    ) : (
      <ViewMessage>
        Pesanan gagal dimuat.{" "}
        <button type="button" onClick={() => order.refetch()} className={LINK}>
          Coba lagi
        </button>
      </ViewMessage>
    );
  }
  if (!order.data) {
    return <ViewMessage>Memuat pesanan…</ViewMessage>;
  }

  const run = (input: StaffActionInput) => {
    setPendingAction(input.action);
    setDoneMessage(null);
    setErrorMessage(null);
    action.mutate(input, {
      onSuccess: (updated) => {
        setOpenAction(null);
        setDoneMessage(
          `Tersimpan. Status sekarang: ${staffStatusLabel(updated.status, updated.delivery_method).toLowerCase()}.`,
        );
      },
      onError: (error) => {
        setErrorMessage(
          staffErrorMessage(error, "Aksi gagal disimpan. Coba lagi."),
        );
        if (getHttpErrorDetails(error).status === 409) {
          setOpenAction(null);
          void order.refetch();
        }
      },
      onSettled: () => setPendingAction(null),
    });
  };

  return (
    <StaffOrderDetail
      order={order.data}
      shippingOptions={shipping.data?.options ?? []}
      readOnly={session.data.user.role === "cs"}
      openAction={openAction}
      onOpenAction={(next) => {
        setOpenAction(next);
        setErrorMessage(null);
        setDoneMessage(null);
      }}
      pendingAction={pendingAction}
      errorMessage={errorMessage}
      doneMessage={doneMessage}
      onAction={run}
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
