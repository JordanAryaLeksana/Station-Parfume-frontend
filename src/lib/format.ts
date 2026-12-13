const rupiah = new Intl.NumberFormat("id-ID");
export function formatRupiah(amount: number): string {
  return `Rp${rupiah.format(amount)},00`;
}

const dateTime = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});
export function formatDateTime(iso: string): string {
  return dateTime.format(new Date(iso));
}

const date = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
});
export function formatDate(iso: string): string {
  return date.format(new Date(iso));
}
