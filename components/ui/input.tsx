import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "h-11 w-full rounded-2xl border border-ink/12 bg-white/70 px-4 text-sm text-ink placeholder:text-ink-faint/70",
        "focus-visible:border-marigold focus-visible:ring-2 focus-visible:ring-marigold/30",
        "dark:border-parchment/15 dark:bg-night-card/70 dark:text-parchment dark:placeholder:text-parchment/40",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";
