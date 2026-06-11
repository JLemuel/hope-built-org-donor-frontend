# HopeBuilt Frontend-Only Sandbox

This folder is a standalone Vite + React sandbox for frontend-only work. It must use mock data and backend/API placeholders only. The lead developer will connect those placeholders to the real backend after handoff.

## What This Sandbox Is For

- Building and previewing new frontend pages locally.
- Redesigning existing React components using mock data.
- Adding backend/API placeholders that describe what data a page needs.
- Working on Tailwind classes, responsive layout, animations, and UI polish.
- Sharing frontend changes that can later be integrated into the main HopeBuilt app.

## Install First

Install these before running the sandbox:

1. Node.js 22 or newer.
2. pnpm 11.

If pnpm is not installed, run:

```bash
corepack enable
corepack prepare pnpm@11.1.3 --activate
```

## Run Locally

From this folder:

```bash
cd frontend-only
pnpm install
pnpm dev
```

Open the Vite URL printed in the terminal. This sandbox defaults to port `5174`, usually:

```text
http://localhost:5174
```

If that port is busy, Vite may choose another port and print the correct URL.

## Useful Commands

```bash
pnpm dev
```

Starts the local frontend preview.

```bash
pnpm build
```

Type-checks and builds the sandbox.

```bash
pnpm typecheck
```

Runs TypeScript checks without producing a build.

## Important Folder Rules

Do not add backend SDK calls, secrets, or environment-specific values to this sandbox.

## Backend/API Placeholder Rule

If a page needs backend behavior, add a placeholder instead of importing a real backend client.

Allowed:

```text
src/mocks/backend-placeholders.ts
src/mocks/use-mock-api.ts
src/mocks/data.ts
```

Not allowed:

```text
convex/react
@/convex/*
../convex/*
stripe
shopify API clients
Meta API clients
Resend clients
private REST endpoints
real API keys or tokens
```

Every placeholder should include:

1. A clear name matching the intended backend action, such as `campaigns.create` or `donations.createCheckout`.
2. A short description of what the real integration should do later.
3. TypeScript types for the expected input and output shape.
4. Mock data that lets the UI continue working locally.

Example:

```tsx
import { createBackendPlaceholder } from "./backend-placeholders.ts";

type CreateCampaignArgs = {
  title: string;
  category: string;
  goalAmount: number;
};

export const createCampaignPlaceholder = createBackendPlaceholder<
  CreateCampaignArgs,
  { ok: true; temporaryId: string }
>({
  name: "campaigns.create",
  description:
    "Placeholder for campaign creation. Main app integration should replace this with the real backend mutation.",
  mockResult: (args) => ({
    ok: true,
    temporaryId: `mock-campaign-${args.title}`,
  }),
});
```

Using the placeholder in UI:

```tsx
const { createCampaign } = useMockCampaigns();

await createCampaign({
  title: "New campaign",
  category: "Community",
  goalAmount: 10000,
});
```

This makes it clear what needs to be integrated later without exposing backend files or secrets.

## How Mock Data Works

The sandbox uses local mock files:

```text
src/mocks/data.ts
src/mocks/backend-placeholders.ts
src/mocks/mock-auth-provider.tsx
src/mocks/use-mock-api.ts
```

Use these files to add temporary campaigns, donations, users, dashboard stats, placeholder actions, and other frontend fixtures.

When a copied page from the main app uses Convex hooks, replace those calls with mock hooks while working here.

Main app pattern:

```tsx
const campaigns = useQuery(api.campaigns.list);
```

Sandbox pattern:

```tsx
const { campaigns } = useMockCampaigns();
```

Main app mutation pattern:

```tsx
const createCampaign = useMutation(api.campaigns.create);
```

Sandbox pattern:

```tsx
const { createCampaign } = useMockCampaigns();

await createCampaign({
  title: "Placeholder campaign",
  category: "Community",
  goalAmount: 10000,
});
```

## Notes For Frontend Developers

- Match the existing design language in the main app: React, Vite, Tailwind CSS 4, Radix/shadcn-style UI primitives, and `lucide-react` icons.
- Keep components presentational when possible. Pass data through props or mock hooks.
- Avoid changing business logic, auth behavior, production backend contracts, or data models.
- If a page needs backend behavior, add a typed placeholder in `src/mocks/` instead of importing Convex.
- Leave clear names and types for placeholders so the main project owner can integrate them after handoff.
- Do not commit secrets, `.env.local`, API keys, webhook secrets, OAuth secrets, or private deployment URLs.

## Current Mock Routes

```text
/           Frontend sandbox landing page
/campaigns  Mock campaign browse page
/portal     Mock portal dashboard
```

Add more routes in `src/App.tsx` as needed.
