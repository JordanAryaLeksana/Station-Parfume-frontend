import Link from "next/link";
import { cn } from "cn";

const TABS = [
  { key: "parfum", href: "/admin/produk", label: "Parfum" },
  { key: "barang", href: "/admin/produk/barang", label: "Barang jadi" },
] as const;

export type ProductTab = (typeof TABS)[number]["key"];

export default function ProductTabs({ current }: { current: ProductTab }) {
  return (
    <nav aria-label="Jenis produk" className="mt-6">
      <ul className="flex gap-2 border-b border-border">
        {TABS.map((tab) => {
          const active = tab.key === current;

          return (
            <li key={tab.key}>
              <Link
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "-mb-px flex items-center border-b-2 px-3 py-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  active
                    ? "border-primary font-semibold text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
