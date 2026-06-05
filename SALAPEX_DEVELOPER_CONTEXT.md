# Salapex — Developer & Architecture Context

> A technical guide for full-stack developers tasked with turning the Salapex frontend prototype into a fully functional application.

---

## 1. Tech Stack Overview

The project is currently a modern, single-page frontend application. 

**Core Technologies:**
- **Framework**: React 19 (client-side rendering)
- **Bundler**: Vite 8
- **Language**: TypeScript
- **Routing**: React Router v7
- **Styling**: Tailwind CSS v3.4 + native CSS Variables for theming
- **Charting**: Recharts v3.8
- **Icons**: Lucide React
- **Linting**: ESLint v10

**What is NOT currently in the stack:**
- No state management libraries (Redux, Zustand, Recoil).
- No data-fetching libraries (React Query, SWR, Apollo).
- No backend logic, database driver, or ORM (Prisma, Drizzle).
- No actual authentication provider (Firebase Auth, Supabase, Auth0, NextAuth).

---

## 2. Application Architecture

The application uses a standard Single Page Application (SPA) architecture.

### Routing (`App.tsx`)
React Router maps paths to the main `Dashboard` shell. Interestingly, almost all authenticated routes map to the `Dashboard` component, passing an `initialPage` prop (e.g., `<Route path="/calendar" element={<Dashboard initialPage="Calendar" />} />`).

### The Application Shell (`Dashboard.tsx`)
`Dashboard.tsx` is the central orchestrator of the authenticated app. 
1. It reads the current route via `useLocation()` and maps it to an `activePage` type.
2. It renders the `Sidebar` and `Topbar` unconditionally.
3. It conditionally renders the main content area based on the `activePage` state (e.g., rendering `<WalletsPage />`, `<ReportsPage />`, or the default home overview grid).
4. **CSS Injection**: `Dashboard.tsx` injects a large `<style>` block (`pageShellStyles`) that dynamically overrides sidebar item styles based on the active page's class name (e.g., `.wallets-page-active`). 

*Refactor Opportunity*: The CSS string injection in `Dashboard.tsx` is a bit of a hack to style the sidebar items from the parent. A cleaner approach would be to pass the `activePage` state down to the `Sidebar` component and conditionally apply Tailwind classes there.

### Theming (`index.css` & `ThemeContext`)
The app has a robust, fully implemented light/dark mode system.
- Driven by a custom `ThemeProvider` that toggles a `data-theme="dark"` attribute on the `<html>` or `<body>` tag.
- `index.css` defines an extensive set of CSS variables (`--bg-page`, `--text-primary`, `--primary`, etc.) for both light and dark modes.
- *Caveat*: `index.css` contains massive amounts of highly specific selector overrides for dark mode (e.g., `:root[data-theme="dark"] .bg-white { background-color: var(--bg-card) !important; }`). This was likely done to force a dark mode retroactively onto hardcoded Tailwind classes. 
- *Refactor Opportunity*: Migrate to Tailwind's native `dark:` variant classes and clean up `index.css` to rely purely on CSS variables applied via Tailwind config.

---

## 3. Data Flow & State Management

Currently, the application is entirely stateless in terms of persistent data.
- **Hardcoded Mocks**: All data (transactions, wallets, chart data, user profiles) is hardcoded directly inside individual page and component files. 
- **No Global State**: There is no global state management for user data. The `ThemeContext` is the only global context.
- **Props**: Data is occasionally passed down via props to child components (like `FormState` in `SettingsPage`), but there is no centralized data store.

---

## 4. Required Backend Infrastructure

To make this a functional application, the following backend architecture needs to be built:

### A. Authentication System
The `Login` and `SignUp` pages currently just have visual UI. You will need to integrate an auth provider and wrap the `App` routes in an Auth Guard to protect the `/dashboard` routes.

### B. Relational Database Schema
Based on the UI, the required data models are highly relational. A SQL database (PostgreSQL/MySQL) is recommended due to the strict relationships:

1. **User**: `id`, `email`, `password_hash`, `firstName`, `lastName`, `phone`, `businessName`, `businessType`.
2. **Dashboard / Workspace**: `id`, `user_id`, `name`, `icon`. (The UI supports multiple dashboards per user).
3. **Wallet**: `id`, `dashboard_id`, `name`, `type` (cash, bank, e-wallet, investment), `balance`, `currency`.
4. **Transaction**: `id`, `wallet_id`, `type` (income, expense, transfer), `amount`, `category`, `date`, `status` (completed, pending, scheduled), `notes`.
5. **Debt**: `id`, `dashboard_id`, `name`, `lender`, `totalAmount`, `amountPaid`, `interestRate`, `dueDate`, `status`.
6. **Investment**: `id`, `dashboard_id`, `name`, `category`, `principalAmount`, `currentValue`, `startDate`.
7. **Allocation / Budget**: `id`, `dashboard_id`, `category`, `targetPercentage`, `targetAmount`, `type` (percentage or fixed).

### C. API Layer
You will need a REST or GraphQL API to power the UI. Key endpoints required:
- `GET /api/dashboards/:id/summary` (Aggregates total balance, monthly income/expense for the Dashboard Home).
- `GET /api/wallets` and `POST /api/wallets`
- `GET /api/transactions` (Needs strong filtering by date, wallet, and type for the Timeline and Calendar views).
- `POST /api/transactions` (The core action of the app).
- `GET /api/reports/pnl` (Requires aggregation logic on the backend to generate Profit & Loss statements).

---

## 5. Implementation Roadmap for the Full Stack Dev

Here is the recommended order of operations to wire up the backend:

1. **Setup Backend & Auth**: Initialize the backend server/framework. Wire up the Login/Signup pages to issue real JWTs or session cookies.
2. **Define Database Schema & ORM**: Create the tables based on the required models. Seed the database with the mock data currently found in the React components.
3. **Wire up Global State / Data Fetching**: Install a tool like React Query (`@tanstack/react-query`). Create a centralized context or hook for the `activeDashboardId`, as all queries will depend on which dashboard the user is currently viewing.
4. **Replace Mocks Iteratively**: 
   - Start with `WalletsPage.tsx` and `TimelinePage.tsx` as they are the simplest list views.
   - Move to the `Dashboard` home overview, hooking up aggregated summary endpoints.
   - Wire up the `AddNewDashboard` and "Add Transaction" flows to write data to the DB.
5. **Clean up Technical Debt**: Refactor the dark mode CSS overrides in `index.css` to use standard Tailwind `dark:` variants, and move the sidebar CSS injection into standard React prop passing.
