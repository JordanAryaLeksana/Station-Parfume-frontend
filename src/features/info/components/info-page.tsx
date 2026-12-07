import type * as React from "react";

import Typography from "@/components/shared/typography";

export default function InfoPage({
  title,
  lede,
  updated,
  children,
}: {
  title: React.ReactNode;
  lede: React.ReactNode;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-330 px-5 pt-14 pb-24 min-[980px]:px-10 min-[980px]:pt-20 min-[980px]:pb-32">
      <div aria-hidden className="mb-8 takar h-2 w-30" />
      <Typography as="h1" variant="headline" className="text-balance">
        {title}
      </Typography>
      <Typography
        variant="body"
        className="mt-5 max-w-[56ch] text-muted-foreground"
      >
        {lede}
      </Typography>
      {updated && (
        <Typography variant="caption" className="mt-4 text-muted-foreground">
          Diperbarui {updated}
        </Typography>
      )}
      {children}
    </div>
  );
}
