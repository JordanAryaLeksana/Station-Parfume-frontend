"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "lucide-react";

import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";

type CopyButtonProps = {
  value: string;
  label?: string;
  ariaLabel?: string;
};

export default function CopyButton({
  value,
  label = "Salin",
  ariaLabel,
}: CopyButtonProps) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
      window.setTimeout(() => setState("idle"), 2000);
    } catch {
      setState("failed");
    }
  }

  return (
    <span className="inline-flex flex-col items-start gap-1">
      <Button
        type="button"
        variant="line"
        size="sm"
        onClick={copy}
        aria-label={ariaLabel}
      >
        {state === "copied" ? (
          <CheckIcon aria-hidden data-icon="inline-start" />
        ) : (
          <CopyIcon aria-hidden data-icon="inline-start" />
        )}
        {state === "copied" ? "Tersalin" : label}
      </Button>
      {state === "failed" && (
        <Typography as="span" variant="caption" className="text-destructive">
          Tidak bisa menyalin otomatis. Pilih teksnya lalu salin manual.
        </Typography>
      )}
    </span>
  );
}
