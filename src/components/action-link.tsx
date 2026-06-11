import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils.ts";

const actionLinkVariants = cva(
  "rounded-sm text-[13px] font-semibold whitespace-nowrap transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
  {
    variants: {
      tone: {
        emerald: "text-emerald-600 hover:text-emerald-700",
        blue: "text-sky-600 hover:text-sky-700",
        red: "text-red-500 hover:text-red-600",
      },
    },
    defaultVariants: {
      tone: "emerald",
    },
  },
);

export function ActionLink({
  tone,
  className,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof actionLinkVariants>) {
  return (
    <button
      type="button"
      className={cn(actionLinkVariants({ tone }), className)}
      {...props}
    />
  );
}
