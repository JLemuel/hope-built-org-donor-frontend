import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card.tsx";
import type { Stat } from "@/mocks/hopebuilt.ts";

export function StatCards({ stats }: { stats: Stat[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.label} className="gap-2 rounded-2xl py-6 shadow-none bg-secondary/50">
          <CardHeader className="gap-2">
            <CardDescription className="text-[13px]">{stat.label}</CardDescription>
            <CardTitle className="text-3xl font-bold tracking-tight">
              {stat.value}
            </CardTitle>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}
