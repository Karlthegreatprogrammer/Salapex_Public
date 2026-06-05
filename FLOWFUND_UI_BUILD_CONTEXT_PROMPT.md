# Salapex UI Build Context Prompt

Copy and paste this prompt into a future Codex/chat session before asking for new Salapex UI work.

```markdown
# Salapex Project Context

You are working on **Salapex**, a React + TypeScript finance/cashflow dashboard app.

## Primary Goal

Build new Salapex UI pages in a way that stays connected to the existing app structure, shared data needs, route architecture, and dashboard component patterns.

## Hard Rules

| Rule | Instruction |
|---|---|
| Scope | Unless specifically requested, make UI/layout changes only. |
| Logic | Do not add real backend/API logic unless explicitly requested. |
| State | Prefer shared typed mock data before adding page-specific hardcoded data. |
| Styling | Use the existing Tailwind style system and visual language. |
| Components | Reuse existing dashboard/layout components where practical, but refactor them to accept props when needed. |
| Navigation | New sidebar pages must be real routes, not visual-only labels. |
| Consistency | New pages should use the same finance entities and terminology as the dashboard. |
| Verification | Run TypeScript build and lint after changes. |

## Current Tech Stack

| Area | Current Setup |
|---|---|
| Framework | React |
| Language | TypeScript |
| Build tool | Vite |
| Router | React Router DOM using `BrowserRouter`, `Routes`, `Route` |
| Styling | Tailwind CSS + global CSS in `src/index.css` |
| Icons | `lucide-react` |
| Charts | `recharts` |
| State management | None yet |
| API/data layer | None yet |
| Current data source | Mostly local hardcoded constants inside components |

## Important File Structure

```text
src/
  App.tsx
  main.tsx
  index.css

  pages/
    Dashboard.tsx
    Login.tsx
    SignUp.tsx

  components/
    auth/
      AuthLeftPanel.tsx
      LoginPage.tsx
      SignUpPage.tsx

    dashboard/
      AllocationChart.tsx
      CashflowCalendar.tsx
      CashflowHealthCard.tsx
      FlowTimeline.tsx
      InsightsPanel.tsx
      MetricCards.tsx
      QuickActions.tsx
      QuickSummary.tsx
      SecurityFooter.tsx
      WalletsSection.tsx

    layout/
      AccountButton.tsx
      AccountDropdown.tsx
      accountMenu.config.ts
      Sidebar.tsx
      Topbar.tsx

  hooks/
    useDropdown.ts

  assets/
    background/
    logo/
```

## Existing Routes

| Route | File | Status | Notes |
|---|---|---:|---|
| `/` | `src/pages/Login.tsx` | Built UI | Static login page. Login button navigates to `/dashboard`. |
| `/signup` | `src/pages/SignUp.tsx` | Built UI | Static signup page. No submit logic. |
| `/dashboard` | `src/pages/Dashboard.tsx` | Built UI | Main dashboard with hardcoded/mock finance data. |

## Sidebar Items That Need Real Pages

| Sidebar Item | Current Status | Needed Route |
|---|---:|---|
| Dashboard | Built | `/dashboard` |
| Calendar | Missing | `/calendar` |
| Timeline | Missing | `/timeline` |
| Wallets | Missing | `/wallets` |
| Debts | Missing | `/debts` |
| Investments | Missing | `/investments` |
| Allocations | Missing | `/allocations` |
| Reports | Missing | `/reports` |
| Insights | Missing | `/insights` |
| Settings | Missing | `/settings` |

Important: the current sidebar nav items are visual `div`s, not router links. When building real pages, convert them to route-aware navigation.

## Existing Data Situation

There is currently no global store, context, or shared mock data file.

Most finance data is duplicated or hardcoded inside individual dashboard components.

| Data Concept | Current Location | Current Problem |
|---|---|---|
| Transactions | `FlowTimeline.tsx`, `CashflowCalendar.tsx` | No shared transaction type or source of truth. |
| Wallets | `WalletsSection.tsx` | Wallet data is internal to the component. |
| Allocations/Budgets | `AllocationChart.tsx`, `AuthLeftPanel.tsx` | Duplicated visual-only allocation data. |
| Debts | Several dashboard cards | Debt appears as summary text, metric data, calendar dues, timeline rows, and insights. |
| Investments | Several dashboard cards | Investment appears as metric data, wallet data, timeline rows, and insights. |
| Cashflow Summary | `CashflowHealthCard.tsx`, `MetricCards.tsx`, `QuickSummary.tsx` | Same totals repeated in different local constants. |
| Insights | `InsightsPanel.tsx` | Insights are hardcoded inside the card. |
| Dashboards List | `Sidebar.tsx` | Dashboard switcher data is hardcoded in sidebar. |
| User Profile | `accountMenu.config.ts` | Static config only. |

## Existing Local Types

```ts
export type AccountMenuItem = {
  label: string
  icon: LucideIcon
  danger?: boolean
  badge?: string
  hasThemeToggle?: boolean
}

type Metric = {
  label: string
  value: string
  change: string | null
  comparison: string
  note: string
  preview: string
  changeColor?: string
  noteColor?: string
  icon: LucideIcon
  iconBg: string
  iconColor: string
  sparkColor: string
  sparkData: number[]
  severity?: 'warning'
}

type CalendarCell = {
  label: string
  day?: number
  muted?: boolean
}

type CalendarDayData = {
  income?: number
  expense?: number
  debt?: number
  scheduled?: string
}
```

## Recommended Shared Domain Types To Add

Before building many pages, create shared types such as:

| Type | Purpose |
|---|---|
| `Transaction` | Income, expense, loss, investment, and debt payment records. |
| `Wallet` | Business, savings, emergency, investment wallets. |
| `Debt` | Debt accounts, due dates, balances, payments. |
| `Investment` | Investment accounts, deposits, deployed capital, returns. |
| `AllocationCategory` | Budget category target/actual data. |
| `Insight` | Recommendation cards and alerts. |
| `DashboardProfile` | Sari-Sari Store, Food Stall, Online Shop, etc. |
| `UserProfile` | Account identity, role, email, avatar. |

## Component Inventory

| Component | File | Props Now | Reuse Status |
|---|---|---:|---|
| `Dashboard` | `src/pages/Dashboard.tsx` | None | Page shell only. |
| `Login` | `src/pages/Login.tsx` | None | Page shell only. |
| `SignUp` | `src/pages/SignUp.tsx` | None | Page shell only. |
| `AuthLeftPanel` | `src/components/auth/AuthLeftPanel.tsx` | None | Static auth preview. |
| `LoginPage` | `src/components/auth/LoginPage.tsx` | None | Static login form. |
| `SignUpPage` | `src/components/auth/SignUpPage.tsx` | None | Static signup form. |
| `Sidebar` | `src/components/layout/Sidebar.tsx` | None | Should become route-aware and data-driven. |
| `Topbar` | `src/components/layout/Topbar.tsx` | None | Hardcoded business title and notifications. |
| `AccountButton` | `src/components/layout/AccountButton.tsx` | None | Uses static account profile. |
| `AccountDropdown` | `src/components/layout/AccountDropdown.tsx` | None | Config-driven account menu. |
| `CashflowHealthCard` | `src/components/dashboard/CashflowHealthCard.tsx` | None | Dashboard-specific, hardcoded. |
| `MetricCards` | `src/components/dashboard/MetricCards.tsx` | None | Should accept metric data. |
| `AllocationChart` | `src/components/dashboard/AllocationChart.tsx` | None | Should accept allocation data. |
| `CashflowCalendar` | `src/components/dashboard/CashflowCalendar.tsx` | None | Good base for Calendar page, but data is internal. |
| `WalletsSection` | `src/components/dashboard/WalletsSection.tsx` | None | Good base for Wallets page, but data is internal. |
| `QuickActions` | `src/components/dashboard/QuickActions.tsx` | None | Should accept action handlers later. |
| `QuickSummary` | `src/components/dashboard/QuickSummary.tsx` | None | Should accept summary rows. |
| `FlowTimeline` | `src/components/dashboard/FlowTimeline.tsx` | None | Good base for Timeline page, but data is internal. |
| `InsightsPanel` | `src/components/dashboard/InsightsPanel.tsx` | None | Good base for Insights page, but data is internal. |
| `SecurityFooter` | `src/components/dashboard/SecurityFooter.tsx` | None | Reusable static banner. |
| `useDropdown` | `src/hooks/useDropdown.ts` | Generic type only | Reusable dropdown helper. |

## Page Build Map

| Page | What It Should Show | Existing Components To Reuse | Data It Needs | Actions That Affect Other Pages |
|---|---|---|---|---|
| Dashboard | Health, KPIs, allocation preview, calendar preview, wallets, quick actions, summary, timeline, insights | Current dashboard components | All shared finance data | Quick actions create transactions and update totals. |
| Calendar | Month/week/day cashflow, scheduled dues, day transaction details | `CashflowCalendar` | Transactions, debts, scheduled items | Add/edit transactions updates dashboard, timeline, wallets. |
| Timeline | Full transaction feed, search, filters, edit/delete/duplicate | `FlowTimeline` | Transactions | Edits/deletes update dashboard, calendar, wallets. |
| Wallets | Wallet balances, transfer flow, wallet history, goals | `WalletsSection` | Wallets, transactions | Transfers update balances and timeline. |
| Debts | Debt list, balances, due dates, payment schedule, pay debt | Metric/summary/card patterns | Debts, wallets, transactions | Payments update debt balance, wallets, timeline, dashboard. |
| Investments | Investment wallets, deposits, deployed/available capital, performance | Metric/wallet/card patterns | Investments, wallets, transactions | Deposits/withdrawals update wallets, timeline, dashboard. |
| Allocations | Budget categories, target vs actual, edit allocation | `AllocationChart` | Allocation categories, income/expense totals | Allocation edits affect dashboard and reports. |
| Reports | Period summaries, comparisons, charts, exports | Metric cards, Recharts patterns | All finance data | Mostly read/export, with filters. |
| Insights | Full recommendations list, alert detail, dismiss/action states | `InsightsPanel` | Insights, aggregates, debts, allocations | Dismiss writes insight state; CTAs navigate to source pages. |
| Settings | Profile, business settings, currency, theme, team, billing | Account components | User/business profile | Settings affect topbar, sidebar, formatting, preferences. |

## Recommended Build Order

| Priority | Work | Why |
|---:|---|---|
| 1 | Add shared domain types | Prevents inconsistent shapes across pages. |
| 2 | Move mock data into shared modules | Avoids duplicate hardcoded totals and labels. |
| 3 | Make layout route-aware | Sidebar pages need real navigation. |
| 4 | Refactor dashboard cards to accept props | Makes existing UI reusable for new pages. |
| 5 | Build Timeline page | Transactions are the backbone of the app. |
| 6 | Build Calendar page | Calendar also depends heavily on transactions and dues. |
| 7 | Build Wallets, Debts, Investments | These pages depend on transaction impact and balances. |
| 8 | Build Allocations | Needs income/expense data and category structure. |
| 9 | Build Reports and Insights | These are summary/read-heavy pages based on earlier data. |
| 10 | Build Settings | Can be built once user/business profile shape is clearer. |

## Shared Components To Build

| Component | Purpose |
|---|---|
| `AppLayout` | Shared sidebar/topbar/page shell. |
| `PageHeader` | Consistent page title, description, actions. |
| `SectionCard` | Standard card container. |
| `StatCard` | Reusable KPI card. |
| `MoneyAmount` | Consistent peso formatting and positive/negative styling. |
| `PeriodSelector` | Reusable period filter. |
| `FilterTabs` | Reusable tabs with counts. |
| `TransactionRow` | Shared row for timeline, calendar, reports, wallet history. |
| `WalletCard` | Wallet balance/health card. |
| `InsightCard` | Reusable recommendation card. |
| `EmptyState` | Consistent empty state for new pages. |

## Known Issues To Keep In Mind

| Issue | Recommendation |
|---|---|
| Mojibake text like `â‚±`, `â†’`, `â€”` appears in source | Fix encoding or use proper formatting helpers before expanding UI. |
| Sidebar nav is not route-aware | Convert to `NavLink` or equivalent React Router links. |
| Auth pages use plain `<a href>` links | Replace with React Router `Link` when touching auth navigation. |
| `@types/react-router-dom` is v5 while app uses Router v7 | Remove if not needed. |
| Dashboard cards receive no props | Refactor gradually to data-driven components. |
| Same money totals are repeated in several files | Centralize mock data first. |

## Data Flow Target

```text
[Shared Mock Data / Future Store]
        |
        +--> Dashboard
        +--> Calendar
        +--> Timeline
        +--> Wallets
        +--> Debts
        +--> Investments
        +--> Allocations
        +--> Reports
        +--> Insights
        +--> Settings

Write actions:
  Quick Actions
  Calendar day actions
  Timeline edit/delete
  Wallet transfers
  Debt payments
  Investment deposits/withdrawals
  Allocation edits
  Settings changes
```

## Instruction For Future UI Tasks

When asked to build a new Salapex page or component:

1. First inspect the existing matching component patterns.
2. Keep the current visual language: compact finance dashboard, Tailwind, white cards, slate text, blue primary actions, small radii.
3. If the page needs data already shown on the dashboard, use or create shared typed mock data instead of adding another local constant.
4. Add the route and sidebar navigation if the page is a sidebar page.
5. Keep changes scoped to the requested page/component.
6. Do not change unrelated dashboard sections.
7. Run build and lint after implementation.

## Current Verification Baseline

As of the audit:

| Check | Result |
|---|---:|
| `npm run build` | Passes |
| `npm run lint` | Passes |
| Build warning | Vite reports large JS chunk after minification |
| `any` types in `src` | None found |
```
