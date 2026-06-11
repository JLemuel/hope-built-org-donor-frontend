import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar.tsx";
import { Button } from "@/components/ui/button.tsx";
import { StatusBadge } from "@/components/status-badge.tsx";

export function ProfileHeader({
  initials,
  name,
  email,
  memberLine,
  badge,
  badgeIcon,
  actionLabel,
  tabs,
}: {
  initials: string;
  name: string;
  email: string;
  memberLine: string;
  badge: string;
  badgeIcon?: LucideIcon;
  actionLabel: string;
  tabs?: ReactNode;
}) {
  return (
    <section className="border-b border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 pt-10 pb-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="size-15">
              <AvatarFallback className="bg-primary/10 text-xl font-bold text-foreground">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-0.5">
              <h1 className="text-2xl font-bold tracking-tight">{name}</h1>
              <p className="text-sm text-muted-foreground">{email}</p>
              <p className="text-xs text-muted-foreground/70">{memberLine}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <StatusBadge label={badge} icon={badgeIcon} tone="emerald" className="px-3.5 py-1.5" />
            <Button variant="outline" size="sm" className="rounded-full px-4 font-semibold shadow-none">
              {actionLabel}
            </Button>
          </div>
        </div>
        {tabs}
      </div>
    </section>
  );
}
