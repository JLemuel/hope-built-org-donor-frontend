import { useState } from "react";
import { Heart } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs.tsx";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table.tsx";
import { HeadRow } from "@/components/table-primitives.tsx";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card.tsx";
import { Button } from "@/components/ui/button.tsx";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty.tsx";
import { ProfileHeader } from "@/components/profile-header.tsx";
import { StatCards } from "@/components/stat-cards.tsx";
import { CampaignIcon } from "@/components/campaign-icon.tsx";
import { StatusBadge } from "@/components/status-badge.tsx";
import { ActionLink } from "@/components/action-link.tsx";
import { CtaSection } from "@/components/cta-section.tsx";
import {
  allDonations,
  donorEmptyStats,
  donorProfile,
  donorStats,
  oneTimeDonations,
  recurringDonations,
  recurringSubscriptions,
  type DonorDonation,
} from "@/mocks/hopebuilt.ts";

type DonorTab = "all" | "recurring" | "one-time";

const tabItems: { value: DonorTab; label: string }[] = [
  { value: "all", label: "All Donations" },
  { value: "recurring", label: "Recurring" },
  { value: "one-time", label: "One-Time" },
];

const donationsByTab: Record<DonorTab, DonorDonation[]> = {
  all: allDonations,
  recurring: recurringDonations,
  "one-time": oneTimeDonations,
};

function DonationsTable({ donations }: { donations: DonorDonation[] }) {
  return (
    <Table>
      <TableHeader>
        <HeadRow
          columns={["Campaign", "Amount", "Date", "Frequency", "Status", "Receipt"]}
        />
      </TableHeader>
      <TableBody>
        {donations.map((donation) => (
          <TableRow key={donation.id}>
            <TableCell className="px-4 py-4">
              <div className="flex items-center gap-3">
                <CampaignIcon name={donation.icon} />
                <span className="text-sm font-semibold">{donation.campaign}</span>
              </div>
            </TableCell>
            <TableCell className="px-4 py-4 text-sm font-bold">
              {donation.amount}
            </TableCell>
            <TableCell className="px-4 py-4 text-[13px] text-muted-foreground">
              {donation.date}
            </TableCell>
            <TableCell className="px-4 py-4">
              <StatusBadge label={donation.frequency} />
            </TableCell>
            <TableCell className="px-4 py-4">
              <StatusBadge label={donation.status} />
            </TableCell>
            <TableCell className="px-4 py-4">
              <ActionLink>{donation.receiptAction}</ActionLink>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function ManageRecurringSection({ heading }: { heading: string }) {
  return (
    <section className="bg-secondary/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-7 px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-xl font-bold tracking-tight">{heading}</h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {recurringSubscriptions.map((subscription) => (
            <Card key={subscription.id} className="gap-4 rounded-2xl border-0 py-6 shadow-none">
              <CardHeader className="gap-1">
                <div className="flex items-start gap-3">
                  <CampaignIcon name={subscription.icon} />
                  <div className="flex flex-col gap-0.5">
                    <CardTitle className="text-sm font-semibold">
                      {subscription.campaign}
                    </CardTitle>
                    <p className="text-sm font-bold text-emerald-600">
                      {subscription.amountPerMonth}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-1">
                <p className="text-[13px] text-foreground/80">{subscription.nextCharge}</p>
                <p className="text-xs text-muted-foreground">{subscription.paymentMethod}</p>
              </CardContent>
              <CardFooter className="gap-4">
                <button
                  type="button"
                  className="rounded-md border border-amber-300 px-3 py-1 text-xs font-semibold text-amber-600 transition-colors outline-none hover:bg-amber-50 focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                  Pause
                </button>
                <ActionLink tone="red" className="text-xs">
                  Cancel
                </ActionLink>
                <ActionLink className="text-xs">Update Payment</ActionLink>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DonorProfilePage({ empty = false }: { empty?: boolean }) {
  const [tab, setTab] = useState<DonorTab>("all");

  return (
    <main>
      <Tabs value={tab} onValueChange={(value) => setTab(value as DonorTab)} className="gap-0">
        <ProfileHeader
          {...donorProfile}
          tabs={
            <TabsList variant="line" className="gap-8 p-0">
              {tabItems.map((item) => (
                <TabsTrigger
                  key={item.value}
                  value={item.value}
                  className="flex-none px-1 text-sm font-medium after:bg-primary"
                >
                  {item.label}
                </TabsTrigger>
              ))}
            </TabsList>
          }
        />
        {empty ? (
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pt-8 pb-20 sm:px-6 lg:px-8">
            <StatCards stats={donorEmptyStats} />
            <Empty className="border-0 py-16">
              <EmptyHeader>
                <EmptyMedia variant="icon" className="size-14 rounded-full">
                  <Heart />
                </EmptyMedia>
                <EmptyTitle className="text-lg font-bold">No donations yet</EmptyTitle>
                <EmptyDescription>
                  Your donation history will appear here once you make your first
                  contribution.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button className="rounded-full px-6 font-semibold">
                  Explore Campaigns
                </Button>
              </EmptyContent>
            </Empty>
          </div>
        ) : (
          tabItems.map((item) => (
            <TabsContent key={item.value} value={item.value}>
              <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pt-8 pb-14 sm:px-6 lg:px-8">
                <StatCards stats={donorStats[item.value]} />
                <DonationsTable donations={donationsByTab[item.value]} />
              </div>
              <ManageRecurringSection
                heading={
                  item.value === "one-time"
                    ? "Explore More Campaigns"
                    : "Manage Recurring Donations"
                }
              />
            </TabsContent>
          ))
        )}
      </Tabs>
      <CtaSection title="Want to start a campaign?" buttonLabel="Get Started" />
    </main>
  );
}
