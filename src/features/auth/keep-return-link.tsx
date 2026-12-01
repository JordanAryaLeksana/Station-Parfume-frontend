import type * as React from "react";
import Link from "next/link";

import { returnQuery } from "./return-to";

type LinkProps = {
  href: string;
  children: React.ReactNode;
};

export function AuthSwitchLink({ href, children }: LinkProps) {
  return (
    <Link
      href={href}
      className="text-foreground underline underline-offset-4 hover:text-gold-accent"
    >
      {children}
    </Link>
  );
}

export async function KeepReturnLink({
  href,
  searchParams,
  children,
}: LinkProps & {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = returnQuery(await searchParams);

  return <AuthSwitchLink href={`${href}${query}`}>{children}</AuthSwitchLink>;
}
