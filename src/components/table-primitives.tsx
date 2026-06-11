import type * as React from "react";
import { TableHead, TableRow } from "@/components/ui/table.tsx";
import { cn } from "@/lib/utils.ts";

export function HeadRow({ columns }: { columns: string[] }) {
  return (
    <TableRow className="border-0 hover:bg-transparent">
      {columns.map((column, index) => (
        <TableHead
          key={column}
          className={cn(
            "h-11 bg-secondary px-4 text-xs font-medium text-foreground",
            index === 0 && "rounded-tl-lg",
            index === columns.length - 1 && "rounded-tr-lg",
          )}
        >
          {column}
        </TableHead>
      ))}
    </TableRow>
  );
}

export function cellClass(className?: string) {
  return cn("px-4 py-4", className);
}

export type StatusTextTone = "emerald" | "orange" | "red";

export function StatusText({
  tone,
  children,
}: {
  tone: StatusTextTone;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "text-[13px] font-semibold",
        tone === "emerald" && "text-emerald-600",
        tone === "orange" && "text-orange-500",
        tone === "red" && "text-red-500",
      )}
    >
      {children}
    </span>
  );
}
