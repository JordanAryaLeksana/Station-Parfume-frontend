import type { DeliveryMethod, ShippingOption, ShippingPayment } from "./types";

export type CourierInfo = {
  name: string;
  area?: string;
  trackUrl?: string;
  ratesUrl?: string;
};

const COURIERS: Partial<Record<string, CourierInfo>> = {
  wahana: {
    name: "Wahana",
    area: "Jabodetabek, Jawa Tengah, dan Jawa Timur",
    trackUrl: "https://www.wahana.com/#lacakkiriman",
  },
  jnt: {
    name: "J&T Express",
    area: "Seluruh Indonesia",
    trackUrl: "https://jet.co.id/track",
    ratesUrl: "https://jet.co.id/rates",
  },
  jne: {
    name: "JNE",
    area: "Seluruh Indonesia",
    trackUrl: "https://www.jne.co.id/tracking-package",
    ratesUrl: "https://www.jne.co.id/shipping-fee",
  },
  kurir_toko: {
    name: "Diantar toko",
    area: "Karawang, diantar langsung oleh toko tanpa resi",
  },
};

export function courierInfo(code: string): CourierInfo {
  return COURIERS[code] ?? { name: code };
}

export const DELIVERY_METHOD_LABEL: Record<DeliveryMethod, string> = {
  courier: "Dikirim ke alamat",
  pickup: "Ambil di toko",
};

export const SHIPPING_PAYMENT_LABEL: Record<ShippingPayment, string> = {
  cod: "Ongkir dibayar tunai ke kurir saat paket tiba",
  free: "Gratis ongkir",
  paid: "Ongkir sudah dibayar",
};

export function servesAddress(
  option: ShippingOption,
  province: string,
  city: string,
): boolean {
  if (!option.regions?.length) {
    return true;
  }

  const wantedProvince = province.trim().toLowerCase();
  const place = city.toLowerCase();

  return option.regions.some(
    (region) =>
      region.province.toLowerCase() === wantedProvince &&
      (!region.cities?.length ||
        region.cities.some((keyword) => place.includes(keyword))),
  );
}
