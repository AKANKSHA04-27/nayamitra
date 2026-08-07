import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl font-body font-semibold transition-all duration-200 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 overflow-hidden",
  {
    variants: {
      variant: {
        primary:
          "bg-ink text-parchment shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5 dark:bg-marigold dark:text-night",
        marigold:
          "bg-marigold text-ink shadow-soft hover:bg-marigold-dark hover:-translate-y-0.5",
        outline:
          "border border-ink/15 text-ink hover:bg-ink/5 dark:border-parchment/20 dark:text-parchment dark:hover:bg-parchment/10",
        ghost:
          "text-ink hover:bg-ink/5 dark:text-parchment dark:hover:bg-parchment/10",
        seal: "bg-seal text-parchment shadow-seal hover:bg-seal-dark hover:-translate-y-0.5",
        link: "text-ink underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-5 text-sm",
        lg: "h-14 px-8 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), "btn-shimmer group", className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
