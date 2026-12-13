import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";
import { cn } from "cn";

import Typography from "@/components/shared/typography";

type StaffPageProps = {
  title?: string;
  back?: { href: string; label: string };
  actions?: ReactNode;
  className?: string;
  children: ReactNode;
};

export default function StaffPage({
  title,
  back,
  actions,
  className,
  children,
}: StaffPageProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-6xl px-5 pt-6 pb-16 min-[980px]:px-10 min-[980px]:pt-10 min-[980px]:pb-24",
        className,
      )}
    >
      {back && (
        <Typography variant="caption" className="mb-3 text-muted-foreground">
          <Link
            href={back.href}
            className="inline-flex items-center gap-1.5 underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <ArrowLeftIcon aria-hidden className="size-3.5" />
            {back.label}
          </Link>
        </Typography>
      )}
      {(title || actions) && (
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          {title && (
            <Typography as="h1" variant="title">
              {title}
            </Typography>
          )}
          {actions}
        </div>
      )}
      {children}
    </div>
  );
}
