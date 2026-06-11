import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs.tsx";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table.tsx";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card.tsx";
import { ProfileHeader } from "@/components/profile-header.tsx";
import { StatCards } from "@/components/stat-cards.tsx";
import { CampaignIcon } from "@/components/campaign-icon.tsx";
import { StatusBadge } from "@/components/status-badge.tsx";
import { ActionLink } from "@/components/action-link.tsx";
import { CtaSection } from "@/components/cta-section.tsx";
import { HeadRow, StatusText } from "@/components/table-primitives.tsx";
import {
  activeCampaignCards,
  orgCampaignRows,
  orgDonations,
  orgProfile,
  orgStats,
  orgSupporterRows,
  topSupporterCards,
} from "@/mocks/hopebuilt.ts";

type OrgTab = "overview" | "campaigns" | "supporters";

const tabItems: { value: OrgTab; label: string }[] = [
  { value: "overview", label: "Overview" },
  { value: "campaigns", label: "Campaigns" },
  { value: "supporters", label: "Supporters" },
];

const supporterAvatarTones = [
  "bg-emerald-50 text-emerald-500",
  "bg-amber-50 text-amber-500",
  "bg-pink-50 text-pink-500",
];

function RecentDonationsTable() {
  return (
    <Table>
      <TableHeader>
        <HeadRow columns={["Donor", "Amount", "Date", "Campaign", "Method", "Status"]} />
      </TableHeader>
      <TableBody>
        {orgDonations.map((donation) => (
          <TableRow key={donation.id}>
            <TableCell className="px-4 py-4">
              <div className="flex items-center gap-3">
                <CampaignIcon name={donation.icon} />
                <span className="text-sm font-semibold">{donation.donor}</span>
              </div>
            </TableCell>
            <TableCell className="px-4 py-4 text-sm font-bold">{donation.amount}</TableCell>
            <TableCell className="px-4 py-4 text-[13px] text-muted-foreground">
              {donation.date}
            </TableCell>
            <TableCell className="px-4 py-4">
              <StatusBadge label={donation.campaign} tone="neutral" />
            </TableCell>
            <TableCell className="px-4 py-4">
              <StatusBadge label={donation.method} tone="neutral" />
            </TableCell>
            <TableCell className="px-4 py-4">
              <StatusText tone={donation.status === "Pending" ? "orange" : "emerald"}>
                {donation.status}
              </StatusText>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function CampaignsTable() {
  return (
    <Table>
      <TableHeader>
        <HeadRow
          columns={["Campaign Name", "Goal", "Raised", "Donors", "Status", "Actions"]}
        />
      </TableHeader>
      <TableBody>
        {orgCampaignRows.map((campaign) => (
          <TableRow key={campaign.id}>
            <TableCell className="px-4 py-4">
              <div className="flex items-center gap-3">
                <CampaignIcon name={campaign.icon} />
                <span className="text-sm font-semibold">{campaign.name}</span>
              </div>
            </TableCell>
            <TableCell className="px-4 py-4 text-sm font-bold">{campaign.goal}</TableCell>
            <TableCell className="px-4 py-4 text-[13px] text-muted-foreground">
              {campaign.raised}
            </TableCell>
            <TableCell className="px-4 py-4">
              <StatusBadge label={campaign.donors} tone="neutral" />
            </TableCell>
            <TableCell className="px-4 py-4">
              <StatusBadge
                label={campaign.status}
                tone={
                  campaign.status === "Active"
                    ? "emerald"
                    : campaign.status === "Paused"
                      ? "amber"
                      : "blue"
                }
              />
            </TableCell>
            <TableCell className="px-4 py-4">
              <ActionLink tone={campaign.action === "View" ? "blue" : "emerald"}>
                {campaign.action}
              </ActionLink>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function SupportersTable() {
  return (
    <Table>
      <TableHeader>
        <HeadRow
          columns={[
            "Supporter",
            "Total Given",
            "Last Donation",
            "Frequency",
            "Campaign",
            "Status",
          ]}
        />
      </TableHeader>
      <TableBody>
        {orgSupporterRows.map((supporter) => (
          <TableRow key={supporter.id}>
            <TableCell className="px-4 py-4">
              <div className="flex items-center gap-3">
                <CampaignIcon name={supporter.icon} />
                <span className="text-sm font-semibold">{supporter.supporter}</span>
              </div>
            </TableCell>
            <TableCell className="px-4 py-4 text-sm font-bold">
              {supporter.totalGiven}
            </TableCell>
            <TableCell className="px-4 py-4 text-[13px] text-muted-foreground">
              {supporter.lastDonation}
            </TableCell>
            <TableCell className="px-4 py-4">
              <StatusBadge label={supporter.frequency} />
            </TableCell>
            <TableCell className="px-4 py-4">
              <StatusBadge label={supporter.campaign} tone="neutral" />
            </TableCell>
            <TableCell className="px-4 py-4">
              <StatusText tone={supporter.status === "Inactive" ? "red" : "emerald"}>
                {supporter.status}
              </StatusText>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function ActiveCampaignsSection() {
  return (
    <section className="bg-secondary/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-7 px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-xl font-bold tracking-tight">Active Campaigns</h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {activeCampaignCards.map((campaign) => (
            <Card key={campaign.id} className="gap-4 rounded-2xl border-0 py-6 shadow-none">
              <CardHeader className="gap-1">
                <div className="flex items-start gap-3">
                  <CampaignIcon name={campaign.icon} />
                  <div className="flex flex-col gap-0.5">
                    <CardTitle className="text-sm font-semibold">{campaign.name}</CardTitle>
                    <p className="text-sm font-bold text-emerald-600">
                      {campaign.raisedLine}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-1">
                <p className="text-[13px] text-foreground/80">{campaign.fundedLine}</p>
                <p className="text-xs text-muted-foreground">{campaign.endsLine}</p>
              </CardContent>
              <CardFooter className="gap-4">
                <StatusBadge
                  label={campaign.status}
                  tone={campaign.status === "Active" ? "emerald" : "blue"}
                  appearance="outline"
                />
                <ActionLink tone="blue" className="text-xs">
                  {campaign.actions[0]}
                </ActionLink>
                <ActionLink className="text-xs">{campaign.actions[1]}</ActionLink>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function TopSupportersSection() {
  return (
    <section className="bg-secondary/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-7 px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-xl font-bold tracking-tight">Top Supporters</h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {topSupporterCards.map((supporter, index) => (
            <Card key={supporter.id} className="gap-4 rounded-2xl border-0 py-6 shadow-none">
              <CardHeader className="gap-1">
                <div className="flex items-start gap-3">
                  <CampaignIcon
                    name="user"
                    className={supporterAvatarTones[index % supporterAvatarTones.length]}
                  />
                  <div className="flex flex-col gap-0.5">
                    <CardTitle className="text-sm font-semibold">{supporter.name}</CardTitle>
                    <p className="text-sm font-bold text-emerald-600">
                      {supporter.totalLine}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-1">
                <p className="text-[13px] text-foreground/80">{supporter.frequencyLine}</p>
                <p className="text-xs text-muted-foreground">{supporter.memberLine}</p>
              </CardContent>
              <CardFooter className="gap-4">
                <StatusBadge label="Active" tone="emerald" appearance="outline" />
                <ActionLink tone="blue" className="text-xs">
                  View Profile
                </ActionLink>
                <ActionLink className="text-xs">Send Thanks</ActionLink>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OrganizationPage() {
  const [tab, setTab] = useState<OrgTab>("overview");

  return (
    <main>
      <Tabs value={tab} onValueChange={(value) => setTab(value as OrgTab)} className="gap-0">
        <ProfileHeader
          {...orgProfile}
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
        <TabsContent value="overview">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pt-8 pb-14 sm:px-6 lg:px-8">
            <StatCards stats={orgStats.overview} />
            <RecentDonationsTable />
          </div>
          <ActiveCampaignsSection />
        </TabsContent>
        <TabsContent value="campaigns">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pt-8 pb-14 sm:px-6 lg:px-8">
            <StatCards stats={orgStats.campaigns} />
            <CampaignsTable />
          </div>
          <ActiveCampaignsSection />
        </TabsContent>
        <TabsContent value="supporters">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pt-8 pb-14 sm:px-6 lg:px-8">
            <StatCards stats={orgStats.supporters} />
            <SupportersTable />
          </div>
          <TopSupportersSection />
        </TabsContent>
      </Tabs>
      {tab === "supporters" ? (
        <CtaSection
          title="Want to reach more supporters?"
          buttonLabel="Share Your Campaigns"
        />
      ) : (
        <CtaSection
          title="Ready to create your next campaign?"
          buttonLabel="Create New Campaign"
        />
      )}
    </main>
  );
}
