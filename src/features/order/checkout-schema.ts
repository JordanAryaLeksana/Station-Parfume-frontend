import { z } from "zod";

import type { CheckoutInput } from "./api";
import { servesAddress } from "./couriers";
import type { ShippingOption } from "./types";

export function normalizePhone(raw: string): string | null {
  let phone = raw.trim().replace(/[\s\-.()]/g, "");

  if (phone.startsWith("+62")) {
    phone = `0${phone.slice(3)}`;
  } else if (phone.startsWith("62")) {
    phone = `0${phone.slice(2)}`;
  } else if (phone.startsWith("8")) {
    phone = `0${phone}`;
  }

  return /^08[1-9]\d{7,10}$/.test(phone) ? phone : null;
}

export function checkoutSchema(options: ShippingOption[]) {
  return z
    .object({
      recipientName: z
        .string()
        .trim()
        .min(2, "Tulis nama penerima.")
        .max(100, "Nama penerima terlalu panjang."),
      recipientPhone: z
        .string()
        .trim()
        .refine(
          (value) => normalizePhone(value) !== null,
          "Nomor WhatsApp belum benar. Contoh: 0812 3456 7890.",
        ),
      deliveryMethod: z.enum(["courier", "pickup"]),
      province: z.string(),
      city: z.string().trim().max(100, "Nama kota terlalu panjang."),
      district: z.string().trim().max(100, "Nama kecamatan terlalu panjang."),
      postalCode: z.string().trim(),
      address: z.string().trim().max(500, "Alamat maksimal 500 karakter."),
      courier: z.string(),
      codTermsAccepted: z.boolean(),
      buyerNote: z.string().trim().max(500, "Catatan maksimal 500 karakter."),
    })
    .superRefine((values, ctx) => {
      if (values.deliveryMethod !== "courier") {
        return;
      }

      const fail = (path: string, message: string) =>
        ctx.addIssue({ code: "custom", path: [path], message });

      if (!values.province) {
        fail("province", "Pilih provinsi.");
      }
      if (values.city.length < 2) {
        fail("city", "Tulis kota atau kabupaten.");
      }
      if (values.district.length < 2) {
        fail("district", "Tulis kecamatan.");
      }
      if (!/^\d{5}$/.test(values.postalCode)) {
        fail("postalCode", "Kode pos terdiri dari 5 angka.");
      }
      if (values.address.length < 10) {
        fail("address", "Tulis alamat lengkap: jalan, nomor rumah, RT/RW.");
      }

      const option = options.find(
        (candidate) => candidate.courier === values.courier,
      );

      if (!option || !servesAddress(option, values.province, values.city)) {
        fail("courier", "Pilih kurir.");
        return;
      }
      if (option.payment === "cod" && !values.codTermsAccepted) {
        fail(
          "codTermsAccepted",
          `Centang dulu persetujuan ongkir untuk memakai ${option.name}.`,
        );
      }
    });
}

export type CheckoutValues = z.input<ReturnType<typeof checkoutSchema>>;

export function checkoutDefaults(recipientName = ""): CheckoutValues {
  return {
    recipientName,
    recipientPhone: "",
    deliveryMethod: "courier",
    province: "",
    city: "",
    district: "",
    postalCode: "",
    address: "",
    courier: "",
    codTermsAccepted: false,
    buyerNote: "",
  };
}

export function toCheckoutInput(
  values: CheckoutValues,
  expectedTotal: number,
): CheckoutInput {
  const base = {
    recipientName: values.recipientName.trim(),
    recipientPhone:
      normalizePhone(values.recipientPhone) ?? values.recipientPhone.trim(),
    buyerNote: values.buyerNote.trim() || undefined,
    expectedTotal,
  };

  if (values.deliveryMethod === "pickup") {
    return { ...base, deliveryMethod: "pickup" };
  }

  return {
    ...base,
    deliveryMethod: "courier",
    courier: values.courier,
    province: values.province,
    city: values.city.trim(),
    district: values.district.trim(),
    postalCode: values.postalCode.trim(),
    address: values.address.trim(),
    codTermsAccepted: values.codTermsAccepted,
  };
}
