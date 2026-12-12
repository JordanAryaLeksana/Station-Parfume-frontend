export type ReturnTo = {
  next: string | null;
  add: number | null;
  qty: number;
};

export const DEFAULT_NEXT = "/akun";
export const STAFF_HOME = "/admin";
export const AUTH_PAGES = ["/login", "/daftar"];

const MAX_QTY = 20;
const PENDING_KEY = "login-return";
const SAME_SITE = "http://station.invalid";

export function safeNext(value: unknown): string {
  return checkedNext(value) ?? DEFAULT_NEXT;
}

function checkedNext(value: unknown): string | null {
  if (typeof value !== "string" || !value.startsWith("/")) {
    return null;
  }
  try {
    const url = new URL(value, SAME_SITE);
    if (url.origin !== SAME_SITE || AUTH_PAGES.includes(url.pathname)) {
      return null;
    }
    return url.pathname + url.search + url.hash;
  } catch {
    return null;
  }
}

function toReturnTo(next: unknown, add: unknown, qty: unknown): ReturnTo {
  const variantId = Number(add);
  const quantity = Number(qty);

  return {
    next: checkedNext(next),
    add: Number.isInteger(variantId) && variantId > 0 ? variantId : null,
    qty:
      Number.isInteger(quantity) && quantity >= 1
        ? Math.min(quantity, MAX_QTY)
        : 1,
  };
}

export function readReturnTo(search: string): ReturnTo {
  const params = new URLSearchParams(search);

  return toReturnTo(params.get("next"), params.get("add"), params.get("qty"));
}

export function returnQuery(
  params: Record<string, string | string[] | undefined>,
): string {
  const kept = new URLSearchParams();
  for (const key of ["next", "add", "qty"]) {
    const value = params[key];
    if (typeof value === "string" && value) {
      kept.set(key, value);
    }
  }
  const query = kept.toString();

  return query ? `?${query}` : "";
}

export function savePendingReturn(returnTo: ReturnTo) {
  sessionStorage.setItem(PENDING_KEY, JSON.stringify(returnTo));
}

export function takePendingReturn(): ReturnTo {
  const raw = sessionStorage.getItem(PENDING_KEY);
  sessionStorage.removeItem(PENDING_KEY);

  try {
    const saved = JSON.parse(raw ?? "null") as Partial<ReturnTo> | null;
    return toReturnTo(saved?.next, saved?.add, saved?.qty);
  } catch {
    return toReturnTo(null, null, null);
  }
}
