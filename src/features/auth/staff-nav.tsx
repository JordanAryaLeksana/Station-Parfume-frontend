"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FlaskConicalIcon,
  LayoutGridIcon,
  PackageIcon,
  ReceiptTextIcon,
  SearchIcon,
  StoreIcon,
  UserRoundIcon,
  UsersIcon,
  XIcon,
  type LucideIcon,
} from "lucide-react";
import { cn } from "cn";

import Logo from "@/components/shared/logo";
import ThemeToggle from "@/components/shared/theme-toggle";
import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useLogout, useSession } from "@/features/auth/api";
import { areasFor, STAFF_AREAS, type StaffArea } from "@/features/auth/roles";
import { roleLabel } from "@/features/staff-accounts/labels";
import { useStaffOrderCounts } from "@/features/staff-orders/api";

const ICONS: Record<string, LucideIcon> = {
  "/admin": LayoutGridIcon,
  "/admin/pesanan": ReceiptTextIcon,
  "/admin/produk": FlaskConicalIcon,
  "/admin/stok": PackageIcon,
  "/admin/akun": UsersIcon,
};

const ORDERS = "/admin/pesanan";

const FOCUS =
  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring";

const ICON_BUTTON = cn(
  "inline-flex size-11 items-center justify-center text-muted-foreground transition-colors hover:text-cream",
  FOCUS,
);

export type StaffUser = {
  name: string;
  role: string;
};

export default function StaffNav() {
  const pathname = usePathname();
  const session = useSession();
  const counts = useStaffOrderCounts();
  const logout = useLogout();
  const user = session.data?.user;

  return (
    <StaffNavView
      areas={session.isPending ? STAFF_AREAS : areasFor(user?.role)}
      pathname={pathname}
      user={user ? { name: user.name, role: user.role } : null}
      waiting={counts.data?.PAID ?? 0}
      loggingOut={logout.isPending}
      onLogout={() => logout.mutate()}
    />
  );
}

type StaffNavViewProps = {
  areas?: StaffArea[];
  pathname?: string | null;
  user?: StaffUser | null;
  waiting?: number;
  loggingOut?: boolean;
  onLogout?: () => void;
};

export function StaffNavView({
  areas = STAFF_AREAS,
  pathname = null,
  user = null,
  waiting = 0,
  loggingOut = false,
  onLogout,
}: StaffNavViewProps) {
  const [searching, setSearching] = useState(false);
  const searchHere = pathname !== ORDERS && areas.length > 0;

  return (
    <>
      <div className="dark sticky top-0 hidden h-dvh flex-col self-start overflow-y-auto border-r border-cream/8 bg-ink-2 min-[980px]:flex">
        <div className="px-5 pt-3">
          <Logo
            href="/admin"
            aria-label="Station Parfume, ringkasan admin"
            eager
            className="h-12"
          />
        </div>
        <div aria-hidden className="mx-5 mt-2 takar h-2" />
        {searchHere && <OrderSearch className="mx-3 mt-5" compact />}
        {areas.length > 0 && (
          <nav aria-label="Menu admin" className="mt-5 px-3">
            <ul className="space-y-0.5">
              {areas.map((area) => (
                <li key={area.href}>
                  <SideLink
                    href={area.href}
                    label={area.label}
                    icon={ICONS[area.href] ?? LayoutGridIcon}
                    current={currentOf(area.href, pathname)}
                    badge={area.href === ORDERS ? waiting : 0}
                  />
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div className="mt-auto border-t border-cream/8 p-3">
          <ShopLink />
          <div className="mt-3 flex items-center gap-2 pl-3">
            <UserLines user={user} className="min-w-0 flex-1" />
            <ThemeToggle className="text-muted-foreground hover:text-cream" />
          </div>
          <LogoutButton
            onLogout={onLogout}
            loggingOut={loggingOut}
            className="mt-3"
          />
        </div>
      </div>

      <header className="dark sticky top-0 z-40 border-b border-cream/8 bg-ink-2 min-[980px]:hidden">
        <div className="flex h-14 items-center gap-1 pr-1.5 pl-4">
          <Logo
            href="/admin"
            aria-label="Station Parfume, ringkasan admin"
            eager
            className="mr-auto h-11"
          />
          {searchHere && (
            <button
              type="button"
              aria-label="Cari pesanan"
              aria-expanded={searching}
              aria-controls="cari-pesanan"
              onClick={() => setSearching((open) => !open)}
              className={ICON_BUTTON}
            >
              {searching ? (
                <XIcon aria-hidden className="size-5" strokeWidth={1.5} />
              ) : (
                <SearchIcon aria-hidden className="size-5" strokeWidth={1.5} />
              )}
            </button>
          )}
          <AccountMenu
            user={user}
            onLogout={onLogout}
            loggingOut={loggingOut}
          />
        </div>
        {searchHere && searching && (
          <OrderSearch
            id="cari-pesanan"
            focusOnOpen
            className="px-3 pb-3"
            onDone={() => setSearching(false)}
          />
        )}
      </header>

      {areas.length > 0 && (
        <nav
          aria-label="Menu admin"
          className="dark fixed inset-x-0 bottom-0 z-40 border-t border-cream/8 bg-ink-2 pb-[env(safe-area-inset-bottom)] min-[980px]:hidden"
        >
          <ul className="grid auto-cols-fr grid-flow-col">
            {areas.map((area) => (
              <li key={area.href}>
                <BottomLink
                  href={area.href}
                  label={area.label}
                  icon={ICONS[area.href] ?? LayoutGridIcon}
                  current={currentOf(area.href, pathname)}
                  badge={area.href === ORDERS ? waiting : 0}
                />
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}

function currentOf(href: string, pathname: string | null) {
  if (!pathname) {
    return undefined;
  }
  if (pathname === href) {
    return "page" as const;
  }
  if (href !== "/admin" && pathname.startsWith(`${href}/`)) {
    return "true" as const;
  }

  return undefined;
}

type NavLinkProps = {
  href: string;
  label: string;
  icon: LucideIcon;
  current?: "page" | "true";
  badge: number;
};

function SideLink({ href, label, icon: Icon, current, badge }: NavLinkProps) {
  return (
    <Link
      href={href}
      aria-current={current}
      className={cn(
        "relative flex h-11 items-center gap-3 px-3 text-sm transition-colors duration-200",
        FOCUS,
        current
          ? "bg-cream/6 font-semibold text-cream before:absolute before:top-1/2 before:left-0 before:h-px before:w-2 before:bg-gold"
          : "text-muted-foreground hover:bg-cream/4 hover:text-cream",
      )}
    >
      <Icon
        aria-hidden
        className={cn("size-4.5", current && "text-gold")}
        strokeWidth={1.5}
      />
      <span className="flex-1">{label}</span>
      {badge > 0 && (
        <span className="min-w-6 bg-gold px-1.5 text-center text-xs font-semibold text-ink tabular-nums">
          {badge}
          <span className="sr-only"> perlu diproses</span>
        </span>
      )}
    </Link>
  );
}

function BottomLink({ href, label, icon: Icon, current, badge }: NavLinkProps) {
  return (
    <Link
      href={href}
      aria-current={current}
      className={cn(
        "relative flex h-16 flex-col items-center justify-center gap-1 text-[11px] transition-colors duration-200",
        FOCUS,
        current
          ? "font-semibold text-cream before:absolute before:top-0 before:left-1/2 before:h-px before:w-6 before:-translate-x-1/2 before:bg-gold"
          : "text-muted-foreground hover:text-cream",
      )}
    >
      <span className="relative">
        <Icon
          aria-hidden
          className={cn("size-5", current && "text-gold")}
          strokeWidth={1.5}
        />
        {badge > 0 && (
          <span
            aria-hidden
            className="absolute -top-1.5 -right-3 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[10px] leading-none font-semibold text-ink tabular-nums"
          >
            {badge > 99 ? "99+" : badge}
          </span>
        )}
      </span>
      <span>
        {label}
        {badge > 0 && <span className="sr-only">, {badge} perlu diproses</span>}
      </span>
    </Link>
  );
}

function ShopLink() {
  return (
    <a
      href="/"
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "flex h-11 items-center gap-3 px-3 text-sm text-muted-foreground transition-colors duration-200 hover:bg-cream/4 hover:text-cream",
        FOCUS,
      )}
    >
      <StoreIcon aria-hidden className="size-4.5" strokeWidth={1.5} />
      Lihat toko
      <span className="sr-only">(tab baru)</span>
    </a>
  );
}

function UserLines({
  user,
  className,
}: {
  user: StaffUser | null;
  className?: string;
}) {
  if (!user) {
    return (
      <div aria-hidden className={className}>
        <span className="block h-3 w-28 bg-cream/10 motion-safe:animate-pulse" />
        <span className="mt-2 block h-2.5 w-14 bg-cream/10 motion-safe:animate-pulse" />
      </div>
    );
  }

  return (
    <div className={className}>
      <Typography variant="caption" className="truncate font-semibold">
        {user.name}
      </Typography>
      <Typography variant="caption" className="text-muted-foreground">
        {roleLabel(user.role)}
      </Typography>
    </div>
  );
}

function LogoutButton({
  onLogout,
  loggingOut,
  className,
}: {
  onLogout?: () => void;
  loggingOut: boolean;
  className?: string;
}) {
  return (
    <Button
      type="button"
      variant="line"
      onClick={onLogout}
      disabled={!onLogout || loggingOut}
      className={cn("h-10 w-full", className)}
    >
      {loggingOut ? "Keluar…" : "Keluar"}
    </Button>
  );
}

function AccountMenu({
  user,
  onLogout,
  loggingOut,
}: {
  user: StaffUser | null;
  onLogout?: () => void;
  loggingOut: boolean;
}) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button type="button" aria-label="Menu akun" className={ICON_BUTTON}>
          <UserRoundIcon aria-hidden className="size-5" strokeWidth={1.5} />
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="gap-0">
        <SheetHeader className="border-b border-border px-5 pt-6 pb-5">
          <SheetTitle>{user?.name ?? "Akun staf"}</SheetTitle>
          <SheetDescription>
            {user ? `Masuk sebagai ${roleLabel(user.role)}` : "Memuat akun…"}
          </SheetDescription>
        </SheetHeader>
        <div className="px-2 py-2">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "flex h-12 items-center gap-3 px-3 text-sm transition-colors hover:text-gold-accent",
              FOCUS,
            )}
          >
            <StoreIcon aria-hidden className="size-4.5" strokeWidth={1.5} />
            Lihat toko
            <span className="sr-only">(tab baru)</span>
          </a>
          <div className="flex h-12 items-center justify-between pl-3">
            <span aria-hidden className="text-sm">
              Mode gelap
            </span>
            <ThemeToggle />
          </div>
        </div>
        <SheetFooter className="border-t border-border px-5 py-5">
          <LogoutButton onLogout={onLogout} loggingOut={loggingOut} />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

function OrderSearch({
  id,
  compact = false,
  focusOnOpen = false,
  className,
  onDone,
}: {
  id?: string;
  compact?: boolean;
  focusOnOpen?: boolean;
  className?: string;
  onDone?: () => void;
}) {
  const router = useRouter();

  return (
    <form
      id={id}
      role="search"
      aria-label="Cari pesanan"
      className={cn("flex gap-1.5", className)}
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const q = String(new FormData(form).get("q") ?? "").trim();
        if (!q) {
          return;
        }
        router.push(`${ORDERS}?${new URLSearchParams({ tab: "semua", q })}`);
        form.reset();
        onDone?.();
      }}
    >
      <Input
        ref={(input) => {
          if (focusOnOpen) {
            input?.focus();
          }
        }}
        name="q"
        type="search"
        aria-label="Cari pesanan"
        placeholder={compact ? "Cari pesanan" : "Nomor, nama, HP, atau resi"}
        className={cn(compact && "h-10 px-3 md:text-sm")}
      />
      <button
        type="submit"
        aria-label="Cari"
        className={cn(
          "inline-flex shrink-0 items-center justify-center border border-input text-muted-foreground transition-colors hover:border-gold hover:text-cream",
          compact ? "size-10" : "size-12",
          FOCUS,
        )}
      >
        <SearchIcon aria-hidden className="size-4.5" strokeWidth={1.5} />
      </button>
    </form>
  );
}
