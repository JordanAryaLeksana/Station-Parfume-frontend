"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "cn";

import Typography from "@/components/shared/typography";
import { useSession } from "@/features/auth/api";
import { areasFor, STAFF_AREAS, type StaffArea } from "@/features/auth/roles";

export default function StaffNav() {
  const pathname = usePathname();
  const session = useSession();
  const areas = session.isPending
    ? STAFF_AREAS
    : areasFor(session.data?.user.role);

  return <StaffNavList areas={areas} pathname={pathname} />;
}

type StaffNavListProps = {
  areas?: StaffArea[];
  pathname?: string | null;
};

export function StaffNavList({
  areas = STAFF_AREAS,
  pathname = null,
}: StaffNavListProps) {
  if (areas.length < 2) {
    return null;
  }

  return (
    <nav
      aria-label="Menu staf"
      className="mx-auto w-full max-w-330 px-5 pt-2 min-[980px]:px-10 min-[980px]:pt-4"
    >
      <ul className="flex gap-7 border-b border-border">
        {areas.map((area) => {
          const here = pathname === area.href;
          const inside = Boolean(pathname?.startsWith(`${area.href}/`));

          return (
            <li key={area.href}>
              <Link
                href={area.href}
                aria-current={here ? "page" : inside ? "true" : undefined}
                className={cn(
                  "-mb-px flex h-11 items-center border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  here || inside
                    ? "border-gold-accent text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                <Typography as="span" variant="label">
                  {area.label}
                </Typography>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
