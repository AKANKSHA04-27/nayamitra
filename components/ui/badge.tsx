import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
  {
    variants: {
      variant: {
        marigold: "bg-marigold/15 text-marigold-dark dark:text-marigold",
        seal: "bg-seal/10 text-seal dark:text-seal",
        banyan: "bg-banyan/10 text-banyan dark:text-banyan",
        ink: "bg-ink/8 text-ink dark:bg-parchment/10 dark:text-parchment",
        outline: "border border-ink/15 text-ink dark:border-parchment/20 dark:text-parchment",
      },
    },
    defaultVariants: { variant: "ink" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
