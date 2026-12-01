"use client";

import type * as React from "react";
import { useEffect, useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import {
  useForm,
  useWatch,
  type FieldError as HookFieldError,
} from "react-hook-form";

import Typography from "@/components/shared/typography";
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
import type { Cart } from "@/features/cart/types";
import { CHOICE } from "@/features/catalog/components/purchase-parts";

import type { CheckoutInput } from "../api";
import {
  checkoutDefaults,
  checkoutSchema,
  toCheckoutInput,
  type CheckoutValues,
} from "../checkout-schema";
import { courierInfo, servesAddress } from "../couriers";
import type { ShippingInfo } from "../types";
import CheckoutSummary from "./checkout-summary";

const LINK = "underline underline-offset-4 hover:text-gold-accent";

type CheckoutFormProps = {
  cart: Cart;
  shipping: ShippingInfo;
  initialValues?: Partial<CheckoutValues>;
  pending?: boolean;
  errorMessage?: string | null;
  onSubmit: (input: CheckoutInput) => void;
};

export default function CheckoutForm({
  cart,
  shipping,
  initialValues,
  pending = false,
  errorMessage,
  onSubmit,
}: CheckoutFormProps) {
  const schema = useMemo(
    () => checkoutSchema(shipping.options),
    [shipping.options],
  );
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(schema),
    defaultValues: { ...checkoutDefaults(), ...initialValues },
  });

  const [deliveryMethod, province, city, courier] = useWatch({
    control,
    name: ["deliveryMethod", "province", "city", "courier"],
  });
  const addressReady = province !== "" && city.trim().length >= 2;
  const options = useMemo(
    () =>
      addressReady
        ? shipping.options.filter((option) =>
            servesAddress(option, province, city),
          )
        : [],
    [addressReady, shipping.options, province, city],
  );
  const chosen = options.find((option) => option.courier === courier);

  useEffect(() => {
    if (courier !== "" && !chosen) {
      setValue("courier", "");
    }
  }, [courier, chosen, setValue]);

  const shippingText =
    deliveryMethod === "pickup"
      ? "Gratis, ambil di toko"
      : !chosen
        ? "Pilih kurir dulu"
        : chosen.payment === "free"
          ? "Gratis"
          : "Dibayar ke kurir saat tiba";

  return (
    <form
      noValidate
      onSubmit={handleSubmit((values) =>
        onSubmit(toCheckoutInput(values, cart.total_price)),
      )}
      className="mt-10 grid gap-12 min-[980px]:grid-cols-[1fr_24rem] min-[980px]:items-start"
    >
      <div className="flex min-w-0 flex-col gap-10">
        <Section id="checkout-penerima" title="Penerima">
          <FieldGroup>
            <FormField
              id="checkout-name"
              label="Nama penerima"
              error={errors.recipientName}
            >
              <Input
                id="checkout-name"
                autoComplete="name"
                {...describedBy("checkout-name", errors.recipientName)}
                {...register("recipientName")}
              />
            </FormField>
            <FormField
              id="checkout-phone"
              label="Nomor WhatsApp penerima"
              hint="Untuk kabar pesanan dan nomor resi."
              error={errors.recipientPhone}
            >
              <Input
                id="checkout-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="0812 3456 7890"
                {...describedBy("checkout-phone", errors.recipientPhone, true)}
                {...register("recipientPhone")}
              />
            </FormField>
          </FieldGroup>
        </Section>

        <Section id="checkout-cara" title="Cara terima">
          <fieldset>
            <legend className="sr-only">Cara terima pesanan</legend>
            <div className="grid gap-2.5 min-[560px]:grid-cols-2">
              <ChoiceCard
                value="courier"
                title="Dikirim ke alamat"
                detail="Pilih kurir setelah alamat diisi"
                note="Wahana gratis untuk Jabodetabek, Jawa Tengah, dan Jawa Timur. J&T dan JNE ke seluruh Indonesia."
                {...register("deliveryMethod")}
              />
              <ChoiceCard
                value="pickup"
                title="Ambil di toko"
                detail="Gratis"
                note="Alamat toko dan jam ambil dikirim lewat WhatsApp setelah pembayaran diterima."
                {...register("deliveryMethod")}
              />
            </div>
          </fieldset>
        </Section>

        {deliveryMethod === "courier" && (
          <Section id="checkout-alamat" title="Alamat pengiriman">
            <FieldGroup>
              <FormField
                id="checkout-province"
                label="Provinsi"
                error={errors.province}
              >
                <NativeSelect
                  id="checkout-province"
                  autoComplete="address-level1"
                  {...describedBy("checkout-province", errors.province)}
                  {...register("province")}
                >
                  <option value="" disabled>
                    Pilih provinsi
                  </option>
                  {shipping.provinces.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </NativeSelect>
              </FormField>
              <div className="grid gap-5 min-[560px]:grid-cols-2">
                <FormField
                  id="checkout-city"
                  label="Kota atau kabupaten"
                  error={errors.city}
                >
                  <Input
                    id="checkout-city"
                    autoComplete="address-level2"
                    placeholder="Kab. Karawang"
                    {...describedBy("checkout-city", errors.city)}
                    {...register("city")}
                  />
                </FormField>
                <FormField
                  id="checkout-district"
                  label="Kecamatan"
                  error={errors.district}
                >
                  <Input
                    id="checkout-district"
                    autoComplete="address-level3"
                    {...describedBy("checkout-district", errors.district)}
                    {...register("district")}
                  />
                </FormField>
              </div>
              <FormField
                id="checkout-postal"
                label="Kode pos"
                error={errors.postalCode}
                className="min-[560px]:max-w-48"
              >
                <Input
                  id="checkout-postal"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={5}
                  {...describedBy("checkout-postal", errors.postalCode)}
                  {...register("postalCode")}
                />
              </FormField>
              <FormField
                id="checkout-address"
                label="Alamat lengkap"
                hint="Nama jalan, nomor rumah, RT/RW, kelurahan, dan patokan."
                error={errors.address}
              >
                <Textarea
                  id="checkout-address"
                  autoComplete="street-address"
                  {...describedBy("checkout-address", errors.address, true)}
                  {...register("address")}
                />
              </FormField>
            </FieldGroup>
          </Section>
        )}

        {deliveryMethod === "courier" && (
          <Section id="checkout-kurir" title="Kurir">
            {addressReady ? (
              <fieldset
                aria-describedby={
                  errors.courier ? "checkout-courier-error" : undefined
                }
              >
                <legend className="sr-only">Kurir</legend>
                <div className="grid gap-2.5 min-[560px]:grid-cols-2">
                  {options.map((option) => (
                    <ChoiceCard
                      key={option.courier}
                      value={option.courier}
                      title={option.name}
                      detail={
                        option.payment === "free"
                          ? "Gratis ongkir"
                          : "Ongkir dibayar ke kurir saat tiba"
                      }
                      note={courierInfo(option.courier).area}
                      {...register("courier")}
                    />
                  ))}
                </div>
              </fieldset>
            ) : (
              <Typography variant="body" className="text-muted-foreground">
                Isi provinsi dan kota dulu. Pilihan kurir untuk alamatmu muncul
                di sini.
              </Typography>
            )}
            {errors.courier && (
              <FieldError id="checkout-courier-error" className="mt-3">
                {errors.courier.message}
              </FieldError>
            )}

            {chosen?.payment === "cod" && (
              <div className="mt-6 border border-border bg-card p-5">
                <Field
                  orientation="horizontal"
                  className="items-start"
                  data-invalid={!!errors.codTermsAccepted}
                >
                  <Checkbox
                    id="checkout-cod"
                    className="mt-0.5"
                    {...describedBy(
                      "checkout-cod",
                      errors.codTermsAccepted,
                      true,
                    )}
                    {...register("codTermsAccepted")}
                  />
                  <FieldContent>
                    <FieldLabel htmlFor="checkout-cod" className="font-normal">
                      Saya setuju ongkir dibayar tunai ke kurir saat paket tiba.
                    </FieldLabel>
                    <FieldDescription id="checkout-cod-hint">
                      Kalau paket ditolak atau ongkirnya tidak dibayar, paket
                      kembali ke toko. Paket bisa dikirim ulang setelah
                      ongkirnya dibayar lewat WhatsApp, atau dana dikembalikan
                      setelah dipotong ongkir pergi-pulang.
                    </FieldDescription>
                    {courierInfo(chosen.courier).ratesUrl && (
                      <Typography variant="caption">
                        <a
                          href={courierInfo(chosen.courier).ratesUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={LINK}
                        >
                          Cek perkiraan ongkir di situs {chosen.name}
                        </a>
                      </Typography>
                    )}
                    {errors.codTermsAccepted && (
                      <FieldError id="checkout-cod-error">
                        {errors.codTermsAccepted.message}
                      </FieldError>
                    )}
                  </FieldContent>
                </Field>
              </div>
            )}
          </Section>
        )}

        <Section id="checkout-catatan" title="Catatan untuk toko">
          <Field data-invalid={!!errors.buyerNote}>
            <Textarea
              id="checkout-note"
              aria-labelledby="checkout-catatan"
              placeholder="Boleh dikosongkan. Contoh: tolong dibungkus kado."
              {...describedBy("checkout-note", errors.buyerNote)}
              {...register("buyerNote")}
            />
            {errors.buyerNote && (
              <FieldError id="checkout-note-error">
                {errors.buyerNote.message}
              </FieldError>
            )}
          </Field>
        </Section>
      </div>

      <CheckoutSummary
        cart={cart}
        shippingText={shippingText}
        pending={pending}
        errorMessage={errorMessage}
      />
    </form>
  );
}

function describedBy(id: string, error?: HookFieldError, hint = false) {
  const ids = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean);

  return {
    "aria-invalid": Boolean(error),
    "aria-describedby": ids.length > 0 ? ids.join(" ") : undefined,
  };
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="border-t border-border pt-6">
      <Typography as="h2" id={id} variant="label">
        {title}
      </Typography>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function FormField({
  id,
  label,
  hint,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: HookFieldError;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Field data-invalid={!!error} className={className}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      {children}
      {hint && <FieldDescription id={`${id}-hint`}>{hint}</FieldDescription>}
      {error && <FieldError id={`${id}-error`}>{error.message}</FieldError>}
    </Field>
  );
}

function ChoiceCard({
  title,
  detail,
  note,
  ...input
}: React.ComponentProps<"input"> & {
  title: string;
  detail: string;
  note?: string;
}) {
  return (
    <label className="cursor-pointer">
      <input type="radio" className="peer sr-only" {...input} />
      <span className={cn(CHOICE, "flex h-full flex-col gap-1 p-4")}>
        <Typography as="span" variant="subtitle">
          {title}
        </Typography>
        <Typography as="span" variant="caption" className="font-semibold">
          {detail}
        </Typography>
        {note && (
          <Typography as="span" variant="caption" className="opacity-75">
            {note}
          </Typography>
        )}
      </span>
    </label>
  );
}
