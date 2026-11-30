import * as React from "react";
import { CheckIcon } from "lucide-react";
import { cn } from "cn";

function Checkbox({
  className,
  ...props
}: Omit<React.ComponentProps<"input">, "type">) {
  return (
    <span
      data-slot="checkbox"
      className={cn("relative inline-flex size-5 shrink-0", className)}
    >
      <input
        type="checkbox"
        className="peer absolute inset-0 m-0 size-full cursor-pointer appearance-none opacity-0 disabled:cursor-not-allowed"
        {...props}
      />
      <span
        aria-hidden
        className="pointer-events-none flex size-full items-center justify-center border border-input bg-card text-primary-foreground transition-colors duration-200 peer-checked:border-primary peer-checked:bg-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring peer-disabled:opacity-50 peer-aria-invalid:border-destructive [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100"
      >
        <CheckIcon className="size-3.5" strokeWidth={2.5} />
      </span>
    </span>
  );
}

export { Checkbox };
