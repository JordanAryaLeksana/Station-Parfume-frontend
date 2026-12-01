"use client";

import type * as React from "react";
import { useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch, type UseFormRegisterReturn } from "react-hook-form";

import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import type { ShippingOption } from "@/features/order/types";
import { formatRupiah } from "@/lib/format";

import {
  cancelSchema,
  normalizeResi,
  noteSchema,
  refundSchema,
  shipSchema,
  type CancelValues,
  type NoteValues,
  type RefundValues,
  type ShipValues,
  type StaffActionInput,
} from "../api";
import type { StaffOrder } from "../types";

type FormProps = {
  order: StaffOrder;
  pending: boolean;
  onSubmit: (input: StaffActionInput) => void;
  onClose: () => void;
};

export function ShipForm({
  order,
  options,
  mode,
  pending,
  onSubmit,
  onClose,
}: FormProps & {
  options: ShippingOption[];
  mode: "ship" | "update_shipping";
}) {
  const schema = useMemo(() => shipSchema(options), [options]);
  const reship = mode === "ship" && order.status === "RETURNED";
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ShipValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      courier: order.courier ?? options.at(0)?.courier ?? "",
      trackingNumber:
        mode === "update_shipping" ? (order.tracking_number ?? "") : "",
      shippingPayment: reship ? "paid" : (order.shipping_payment ?? "cod"),
      note: "",
    },
  });
  const courier = useWatch({ control, name: "courier" });
  const option = options.find((candidate) => candidate.courier === courier);

  return (
    <FormBox
      title={
        mode === "update_shipping"
          ? "Betulkan kurir atau resi"
          : reship
            ? "Kirim ulang paket"
            : "Kirim pesanan"
      }
      description={
        reship
          ? "Isi resi baru. Resi lama tetap tersimpan di riwayat dan tidak boleh dipakai lagi."
          : mode === "ship"
            ? "Isi kurir dan nomor resi setelah paket diserahkan ke kurir. Pembeli melihat resinya di halaman pesanan."
            : "Perubahan tercatat di riwayat, lengkap dengan resi yang lama."
      }
    >
      <form
        noValidate
        onSubmit={handleSubmit((values) => {
          const trackingNumber = normalizeResi(values.trackingNumber);
          onSubmit(
            mode === "ship"
              ? {
                  ref: order.order_no,
                  action: "ship",
                  courier: values.courier,
                  trackingNumber,
                  shippingPayment: reship ? values.shippingPayment : undefined,
                  note: values.note,
                }
              : {
                  ref: order.order_no,
                  action: "update_shipping",
                  courier: values.courier,
                  trackingNumber,
                  note: values.note,
                },
          );
        })}
      >
        <FieldGroup>
          <Field data-invalid={!!errors.courier}>
            <FieldLabel htmlFor="staf-courier">Kurir</FieldLabel>
            <NativeSelect
              id="staf-courier"
              aria-invalid={!!errors.courier}
              {...register("courier")}
            >
              {options.map((candidate) => (
                <option key={candidate.courier} value={candidate.courier}>
                  {candidate.name}
                </option>
              ))}
            </NativeSelect>
            {errors.courier && (
              <FieldError>{errors.courier.message}</FieldError>
            )}
          </Field>
          <Field data-invalid={!!errors.trackingNumber}>
            <FieldLabel htmlFor="staf-resi">Nomor resi</FieldLabel>
            <Input
              id="staf-resi"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              aria-invalid={!!errors.trackingNumber}
              aria-describedby="staf-resi-hint"
              {...register("trackingNumber")}
            />
            <FieldDescription id="staf-resi-hint">
              {option?.needs_resi === false
                ? `Boleh dikosongkan untuk ${option.name}.`
                : "Spasi dibuang dan huruf dibuat kapital otomatis."}
            </FieldDescription>
            {errors.trackingNumber && (
              <FieldError>{errors.trackingNumber.message}</FieldError>
            )}
          </Field>
          {reship && (
            <Field>
              <FieldLabel htmlFor="staf-ongkir">Ongkir kirim ulang</FieldLabel>
              <NativeSelect id="staf-ongkir" {...register("shippingPayment")}>
                <option value="paid">
                  Sudah dibayar pembeli lewat WhatsApp
                </option>
                <option value="cod">Dibayar ke kurir saat tiba (COD)</option>
                <option value="free">Ditanggung toko</option>
              </NativeSelect>
            </Field>
          )}
          <NoteField
            register={register("note")}
            error={errors.note?.message}
            placeholder="Boleh dikosongkan."
          />
          <FormButtons
            pending={pending}
            submitLabel={
              mode === "update_shipping"
                ? "Simpan perubahan"
                : "Simpan dan tandai dikirim"
            }
            onClose={onClose}
          />
        </FieldGroup>
      </form>
    </FormBox>
  );
}

export function NoteForm({
  order,
  action,
  title,
  description,
  placeholder,
  submitLabel,
  pending,
  onSubmit,
  onClose,
}: FormProps & {
  action: "return" | "complete" | "to_pickup";
  title: string;
  description: string;
  placeholder: string;
  submitLabel: string;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NoteValues>({
    resolver: zodResolver(noteSchema),
    defaultValues: { note: "" },
  });

  return (
    <FormBox title={title} description={description}>
      <form
        noValidate
        onSubmit={handleSubmit((values) =>
          onSubmit({ ref: order.order_no, action, note: values.note }),
        )}
      >
        <FieldGroup>
          <NoteField
            register={register("note")}
            error={errors.note?.message}
            placeholder={placeholder}
          />
          <FormButtons
            pending={pending}
            submitLabel={submitLabel}
            onClose={onClose}
          />
        </FieldGroup>
      </form>
    </FormBox>
  );
}

export function CancelForm({ order, pending, onSubmit, onClose }: FormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CancelValues>({
    resolver: zodResolver(cancelSchema),
    defaultValues: { reason: "" },
  });

  return (
    <FormBox
      title="Batalkan pesanan yang belum dibayar"
      description="Stok yang ditahan untuk pesanan ini dilepas, dan halaman pembayaran DOKU yang masih terbuka ikut ditutup."
    >
      <form
        noValidate
        onSubmit={handleSubmit((values) =>
          onSubmit({
            ref: order.order_no,
            action: "cancel",
            reason: values.reason,
          }),
        )}
      >
        <FieldGroup>
          <Field data-invalid={!!errors.reason}>
            <FieldLabel htmlFor="staf-alasan">Alasan</FieldLabel>
            <Textarea
              id="staf-alasan"
              aria-invalid={!!errors.reason}
              aria-describedby="staf-alasan-hint"
              placeholder="Contoh: stok bibit habis"
              {...register("reason")}
            />
            <FieldDescription id="staf-alasan-hint">
              Alasan ini dilihat pembeli di halaman pesanannya.
            </FieldDescription>
            {errors.reason && <FieldError>{errors.reason.message}</FieldError>}
          </Field>
          <FormButtons
            pending={pending}
            submitLabel="Ya, batalkan pesanan"
            onClose={onClose}
          />
        </FieldGroup>
      </form>
    </FormBox>
  );
}

export function RefundForm({ order, pending, onSubmit, onClose }: FormProps) {
  const schema = useMemo(() => refundSchema(order.total), [order.total]);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RefundValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      amount: order.total,
      restock: ["PAID", "PROCESSING", "RETURNED"].includes(order.status),
      note: "",
    },
  });

  return (
    <FormBox
      title="Catat dana kembali"
      description="Uangnya ditransfer manual, lewat dashboard DOKU atau transfer bank. Sistem hanya mencatat jumlah dan alasannya, lalu menandai pembayaran sebagai dikembalikan."
    >
      <form
        noValidate
        onSubmit={handleSubmit((values) =>
          onSubmit({
            ref: order.order_no,
            action: "refund",
            amount: values.amount,
            restock: values.restock,
            note: values.note,
          }),
        )}
      >
        <FieldGroup>
          <Field data-invalid={!!errors.amount}>
            <FieldLabel htmlFor="staf-dana">
              Jumlah yang dikembalikan
            </FieldLabel>
            <Input
              id="staf-dana"
              type="number"
              inputMode="numeric"
              min={0}
              max={order.total}
              step={1}
              aria-invalid={!!errors.amount}
              aria-describedby="staf-dana-hint"
              {...register("amount", { valueAsNumber: true })}
            />
            <FieldDescription id="staf-dana-hint">
              Total pesanan {formatRupiah(order.total)}.
              {order.status === "RETURNED" &&
                " Untuk paket COD yang ditolak, biasanya total dikurangi ongkir pergi-pulang."}
            </FieldDescription>
            {errors.amount && <FieldError>{errors.amount.message}</FieldError>}
          </Field>
          <Field orientation="horizontal" className="items-start">
            <Checkbox
              id="staf-restock"
              className="mt-0.5"
              aria-describedby="staf-restock-hint"
              {...register("restock")}
            />
            <FieldContent>
              <FieldLabel htmlFor="staf-restock" className="font-normal">
                Kembalikan stok barang yang stoknya dihitung
              </FieldLabel>
              <FieldDescription id="staf-restock-hint">
                Centang kalau barangnya belum dikirim atau sudah kembali ke
                toko. Parfum racikan tidak punya stok, jadi tidak terpengaruh.
              </FieldDescription>
            </FieldContent>
          </Field>
          <Field data-invalid={!!errors.note}>
            <FieldLabel htmlFor="staf-dana-catatan">Alasan</FieldLabel>
            <Textarea
              id="staf-dana-catatan"
              aria-invalid={!!errors.note}
              aria-describedby="staf-dana-catatan-hint"
              placeholder="Contoh: COD ditolak, dipotong ongkir pergi-pulang Rp36.000"
              {...register("note")}
            />
            <FieldDescription id="staf-dana-catatan-hint">
              Masuk ke riwayat pesanan, tidak dilihat pembeli.
            </FieldDescription>
            {errors.note && <FieldError>{errors.note.message}</FieldError>}
          </Field>
          <FormButtons
            pending={pending}
            submitLabel="Simpan dana kembali"
            onClose={onClose}
          />
        </FieldGroup>
      </form>
    </FormBox>
  );
}

function FormBox({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-4 border border-border bg-card p-5">
      <Typography variant="body" className="font-semibold">
        {title}
      </Typography>
      <Typography variant="caption" className="mt-1 mb-5 text-muted-foreground">
        {description}
      </Typography>
      {children}
    </div>
  );
}

function NoteField({
  register,
  error,
  placeholder,
}: {
  register: UseFormRegisterReturn;
  error?: string;
  placeholder: string;
}) {
  return (
    <Field data-invalid={!!error}>
      <FieldLabel htmlFor="staf-catatan">Catatan untuk riwayat</FieldLabel>
      <Textarea
        id="staf-catatan"
        aria-invalid={!!error}
        placeholder={placeholder}
        {...register}
      />
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
}

function FormButtons({
  pending,
  submitLabel,
  onClose,
}: {
  pending: boolean;
  submitLabel: string;
  onClose: () => void;
}) {
  return (
    <div className="flex flex-col gap-3 min-[560px]:flex-row">
      <Button type="submit" size="atelier" disabled={pending}>
        {pending ? "Menyimpan…" : submitLabel}
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="atelier"
        disabled={pending}
        onClick={onClose}
      >
        Tutup
      </Button>
    </div>
  );
}
