import type * as React from "react";
import { cn } from "cn";

import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";

type FormBoxProps = {
  title: string;
  description: string;
  className?: string;
  children: React.ReactNode;
};

export function FormBox({
  title,
  description,
  className,
  children,
}: FormBoxProps) {
  return (
    <div className={cn("mt-4 border border-border bg-card p-5", className)}>
      <Typography variant="body" className="font-semibold">
        {title}
      </Typography>
      <Typography variant="caption" className="mt-1 mb-5 text-muted-foreground">
        {description}
      </Typography>
      {children}
    </div>
  );
}

type FormButtonsProps = {
  pending: boolean;
  submitLabel: string;
  onClose?: () => void;
};

export function FormButtons({
  pending,
  submitLabel,
  onClose,
}: FormButtonsProps) {
  return (
    <div className="flex flex-col gap-3 min-[560px]:flex-row">
      <Button type="submit" size="atelier" disabled={pending}>
        {pending ? "Menyimpan…" : submitLabel}
      </Button>
      {onClose && (
        <Button
          type="button"
          variant="ghost"
          size="atelier"
          disabled={pending}
          onClick={onClose}
        >
          Tutup
        </Button>
      )}
    </div>
  );
}
