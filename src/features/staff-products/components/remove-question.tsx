"use client";

import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";

type RemoveQuestionProps = {
  id: string;
  question: string;
  lines: string[];
  confirmLabel: string;
  pending?: boolean;
  errorMessage?: string | null;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function RemoveQuestion({
  id,
  question,
  lines,
  confirmLabel,
  pending = false,
  errorMessage,
  onConfirm,
  onCancel,
}: RemoveQuestionProps) {
  return (
    <div
      id={id}
      role="group"
      tabIndex={-1}
      aria-labelledby={`${id}-judul`}
      aria-describedby={`${id}-akibat`}
      className="flex flex-col gap-3 outline-none"
    >
      <Typography id={`${id}-judul`} variant="body" className="font-semibold">
        {question}
      </Typography>
      <ul id={`${id}-akibat`} className="flex list-disc flex-col gap-1 pl-5">
        {lines.map((line) => (
          <Typography as="li" key={line} variant="body">
            {line}
          </Typography>
        ))}
      </ul>
      <div className="flex flex-col gap-3 pt-2 min-[560px]:flex-row">
        <Button
          type="button"
          variant="line"
          size="atelier"
          disabled={pending}
          onClick={onConfirm}
        >
          {pending ? "Menghapus…" : confirmLabel}
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="atelier"
          disabled={pending}
          onClick={onCancel}
        >
          Tidak jadi
        </Button>
      </div>
      {errorMessage && (
        <Typography role="alert" variant="caption" className="text-destructive">
          {errorMessage}
        </Typography>
      )}
    </div>
  );
}
