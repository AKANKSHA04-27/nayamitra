import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "w-full resize-none rounded-2xl border border-ink/12 bg-white/70 px-4 py-3 text-sm text-ink placeholder:text-ink-faint/70",
        "focus-visible:border-marigold focus-visible:ring-2 focus-visible:ring-marigold/30",
        "dark:border-parchment/15 dark:bg-night-card/70 dark:text-parchment dark:placeholder:text-parchment/40",
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";
