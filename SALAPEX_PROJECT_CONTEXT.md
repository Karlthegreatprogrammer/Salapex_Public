# Salapex — Full Project Understanding Report

> Written in plain conversational language, as if explaining the product to a new team member on their first day.

---

## 1. What This Product Is

Salapex is a personal and small-business financial management web application. Think of it as an all-in-one financial dashboard where a Filipino small business owner — someone running a sari-sari store, a small shop, a lending operation, or a side business — can track every peso that comes in and goes out, understand the health of their money, and plan how to grow.

The name comes from a rebrand. The project started life as "FlowFund," which is why many of the source files and folder names still carry that name. The product was later renamed to Salapex, and the logo, branding text, and marketing copy were all updated to reflect that. You will see both names in the codebase — "flowfund" in folder and file names, "Salapex" everywhere the user actually sees the product.

---

## 2. Who This Product Is Built For

The primary user is a Filipino small business owner. The data and sample content throughout the application paint a very specific picture: Juan Dela Cruz, running "Juan's Sari-Sari Store" in Manila. Every peso sign, every category name, every sample transaction tells that story — supplies, inventory, GCash transfers, electricity bills, supplier payments.

That said, the product isn't locked to a single business. The whole system is built around the concept of multiple "dashboards," one per business or income stream. So Juan might have one dashboard for his sari-sari store and another for a small lending business he runs on the side. The product is designed to scale with a person who has more than one thing going on financially.

The user is someone who is not necessarily a trained accountant. They understand their money intuitively, but they need a tool that gives them clarity — how much did I earn this month, where did it all go, am I saving enough, are my investments growing? Salapex answers those questions in a clean, visual way.

---

## 3. The Problem This Product Solves

Small Filipino business owners often manage their money in notebooks, in their head, or through a mix of GCash screenshots and Excel sheets. They can tell you how much cash they have in the drawer today, but they cannot easily answer: "Am I actually profitable?", "How much of what I earned went to operations versus savings?", "Is my lending portfolio healthy?", "Did I remember to pay my bank loan this month?"

Salapex centralizes all of that. It becomes the single place where a small business owner logs every financial event in their life — income, expenses, losses, debt payments, investments — and gets a clear picture of where they stand and where they are headed.

---

## 4. The Core Concept — Dashboards

The most important concept to understand in Salapex is the "dashboard." In this product, a dashboard is not the app's home screen. A dashboard is a financial entity — one business, one income stream, one financial context.

When a user first opens the app, they have one dashboard already set up. They can create more. Each dashboard has its own name, its own icon, its own transactions, and its own financial health profile. In the sample data, the dashboard is called "Sari-Sari Store."

This multi-dashboard model is what separates Salapex from a simple budgeting app. It's built for people who juggle multiple financial identities simultaneously. You could have a "Freelance Income" dashboard and a "Family Budget" dashboard running side by side.

The app's main navigation shell — the sidebar and topbar — always shows which dashboard you are currently viewing, and lets you switch between them or create a new one.

---

## 5. The Main Navigation — What Sections Exist

Once you are inside a dashboard, the sidebar gives you access to eight distinct sections of the application. Each one serves a different purpose, and together they form a complete financial management toolkit.

**Home (Overview)** is the first thing you see when you enter a dashboard. It is a command center — a single screen that summarizes everything: your cashflow health score, your total income and expenses for the month, your recent transactions, your allocation snapshot, your upcoming scheduled payments and debt due dates, and a cashflow trend chart. Think of it as the "morning briefing" for your business finances. It does not let you do anything — it just shows you the most important things at a glance.

**Wallets** is where the user manages their money containers. In the real world, this might be a cash wallet in the drawer, a GCash account, a BDO savings account, and an investment fund. In Salapex, each of those is a "wallet." You can see the balance of each, see recent transactions per wallet, and understand how money flows between them. The sample data shows wallets like "Business Wallet," "Cash Wallet," and "Investment Wallet." Each wallet also has a mini chart showing its balance trend over the past few months.

**Debts** is the loans and obligations tracker. It is where the user logs money they owe — a bank loan, a personal loan from a friend, an SSS salary loan. For each debt, the system tracks the original amount, how much has been paid, how much is remaining, the interest rate, the payment schedule, and the next payment date. There is even a payment timeline that shows upcoming due dates across all debts in a calendar-style view. This is the part of the app that helps a business owner never miss a payment and understand their total liability at any given moment.

**Investments** is the portfolio tracker. It is for money the user has put to work — capital given to a small business they are backing, stocks they own in BDO, a mutual fund, a personal loan they extended to someone (with interest). Each investment entry shows how much was put in (capital), what it is worth now (current value), the gain or loss in peso terms, and the return on investment as a percentage. There is a donut chart that shows how the portfolio is distributed across categories, and a line chart that shows how the total portfolio value has grown month over month.

**Allocation** is the budgeting brain of the product. This is where the user decides how every peso of their income should be split. The sample data shows a "50/20/10/15/5" style system — 40% goes to Operations, 20% to Savings, 15% to Emergency Fund, 15% to Investment, and 10% to Tax and Others. The Allocation page shows the user their budgeted amount per category, how much they actually spent, whether they are over or under budget, and a history of how they have done over the past several months. It also has a mode switch between "Percentage Mode" (budget is a percentage of income) and "Fixed Amount Mode" (budget is a flat number).

**Reports** is the analytical layer. This is where the user goes when they want to understand their finances at a deeper level. It contains six report types — an overview, profit and loss, cashflow statement, balance sheet, category analysis, and custom reports. The overview alone shows six key metrics (total income, total expenses, net profit, net profit margin, total cashflow, and number of transactions), a trend chart comparing income and expenses over time, an expense breakdown by category, and a list of the top five spending areas. The Reports page is the closest the product gets to what an accountant might generate for a formal business review.

**Insights** is the AI-ready intelligence layer. It is similar to Reports but focused on patterns and forward-looking observations rather than historical numbers. It shows income versus expenses as a bar chart, cashflow as an area chart, expense breakdown as a donut chart, top income sources with progress bars, top expense categories with progress bars, and an "Alerts and Reminders" feed that highlights things the user should pay attention to — debt payments due, unusual spikes in spending, investment milestones. There is an "AI Insight" banner at the bottom, styled and ready for AI-generated recommendations to be plugged in. Right now it contains a static encouraging message, but the design intent is clear: this section is being built to receive AI-generated business advice.

**Calendar** is the cashflow calendar — a monthly view where each day on the calendar shows the income and expenses recorded for that day. Clicking on a day opens a "day view" panel below the calendar showing every individual transaction for that day — what time it happened, which wallet it went to, what type it was (income, expense, scheduled payment, debt due). There is also an "Add Entry" side panel that lets you log a new transaction directly from the calendar. Summary cards above the calendar show totals for income, expenses, losses, net cashflow, and scheduled payments for the current month.

**Timeline** is the transaction feed — a reverse-chronological list of every financial event, grouped by date. Each entry shows the transaction name, the dashboard it belongs to, the time it happened, the wallet it affected, and the resulting balance after that transaction. Think of it as a bank statement view. There is a search bar to find specific transactions and a filter panel on the sidebar where you can filter by transaction type, wallet, category, status, amount range, or notes.

---

## 6. The Settings and User Profile

The Settings page is comprehensive. It has nine sections accessible from a left-side navigation panel:

Profile and Account lets the user update their personal information (name, email, phone, business name, business type) and their business information (industry, address, city, country, postal code). The sample user is "Juan Dela Cruz," a small business owner in Manila. There is also a profile picture section with upload and remove capabilities.

Dashboard Settings would let the user configure settings for their active dashboard — its name, icon, preferences.

Currency and Region lets the user set their preferred currency (the default and only currency shown in the sample data is Philippine Pesos) and region settings.

Notifications gives the user control over what kinds of alerts they receive.

Security and Privacy houses the password and two-factor authentication settings. The sample shows 2FA as a toggle switch, and "Active Sessions" showing 2 active devices.

Appearance would control the light/dark theme and visual preferences.

Data and Export is where users could export their financial data.

Integrations is for connecting external services.

Help and Support is for getting assistance.

---

## 7. The Authentication Flow

Before any of this is accessible, the user must log in or sign up. The login and signup pages share a two-panel layout. The left panel is a rich branded panel with the Salapex logo, a tagline ("Manage your cashflow. Grow your business."), and a live-looking mockup of the dashboard UI showing what the user will see inside. This mockup is animated and shows cashflow health, net earnings, wallet metrics, an allocation chart, and a mini cashflow calendar — a preview of the product they are about to use. The right panel contains the actual form fields for authentication. There are separate pages for login, signup, and forgot password.

---

## 8. The Visual Identity and Design Language

Salapex has a clearly defined visual identity. The primary color throughout the entire app is a medium-to-dark green, used for active navigation items, primary buttons, positive financial indicators, progress bars, and charts. The design team has created CSS custom properties for this primary color and its variants (light tint, hover state, border color) so it can be swapped out easily if the brand color ever changes.

The overall aesthetic is "modern fintech" — clean white cards with very subtle shadows, a light gray page background, and crisp typography. Every card has rounded corners. Numbers are displayed in bold. Positive values are green; negative values and over-budget states are red; warnings and "needs attention" states use amber or orange. Status badges use softly tinted backgrounds to convey meaning without being loud.

The application also has a full dark mode. The entire system switches between light and dark themes using a ThemeContext that persists the user's preference. The dark mode swaps in darker backgrounds and adjusts the green accents to remain readable.

---

## 9. How the Application is Structured Internally

The application loads as a single-page React application. It starts at the authentication screen. After login, the user is placed inside the main Dashboard shell — a layout component that contains the sidebar navigation, the top bar, and a content area. The content area renders different "pages" depending on which sidebar item is active. These pages are self-contained components (Wallets, Debts, Investments, Allocations, Reports, Insights, Calendar, Timeline, Settings) that slot into that content area.

The sidebar handles navigation between sections. The topbar shows the current dashboard name, a theme toggle, notification bell, and the user avatar. The application does not reload the browser between sections — it is all client-side rendering with React.

---

## 10. The Data Model

At this stage of development, the application uses hardcoded sample data directly inside each page component. There is no backend API, no database, and no live data — everything is mock data written in TypeScript. This means the application is essentially a fully functional UI prototype with simulated data, not a live product connected to real financial records yet.

The data is rich and realistic. The sample persona (Juan Dela Cruz, Sari-Sari Store, Manila) is used consistently across all pages. The same income figures (₱78,450 for May 2025), expense figures (₱35,770), debt amounts, investment entries, and wallet balances appear across the dashboard home, wallets, reports, insights, calendar, and timeline pages. This consistency is intentional — it creates the illusion that all these sections are looking at the same underlying dataset, even though they are not actually connected.

---

## 11. Where the Product Is In Its Development

Salapex is a well-built UI prototype — a working, navigable, visually polished front-end application that demonstrates the full intended feature set. Every page is functional in terms of UI interactions: tabs work, dropdowns open and close, calendars are clickable, forms have editable fields, toggle switches toggle, theme switching works.

What does not yet exist: a backend, a real database, user authentication that actually validates credentials, real financial data entry that persists, or an actual AI system powering the Insights recommendations.

The product is at the stage where the design and interface are essentially complete and the next major work would be building the backend infrastructure to make it a real, live application.

---

## 12. The Currency and Market Context

Everything in this product is denominated in Philippine Pesos (₱). All sample data uses Filipino naming conventions, Filipino cities (Manila), Filipino payment systems (GCash), and Filipino financial institutions (BDO Unibank). The target market is explicitly the Philippines, likely urban or semi-urban small business owners who are digitally active enough to use a web application for financial management.

---

## 13. The Product's Tone and Voice

Salapex speaks to its users in a supportive, encouraging tone. The Insights page displays messages like "Great job! Net profit is 18.6% higher than last month." The AI Insight bar says "Your business is growing! Keep managing expenses well to maintain this positive trend." The allocation page reminds users: "Allocation helps you plan, but consistency makes the difference." This is not a cold financial tool that just shows you numbers — it is designed to feel like a smart financial coach in your pocket.

---

## 14. What Makes Salapex Different

The key differentiator is the multi-dashboard model combined with the breadth of financial coverage in one place. Most simple budgeting apps track income and expenses. Salapex goes several layers deeper — it adds debt tracking with payment schedules, investment portfolio tracking with ROI calculations, cash allocation planning with budget vs. actual comparison, a calendar showing daily cashflow, and a timeline feed with running wallet balances after each transaction. For a Filipino small business owner who has never had a real financial management system, getting all of that in a single clean interface is a meaningful upgrade.

---

## 15. The "Add New Dashboard" Flow

When a user wants to create a new dashboard, they go through a setup flow that collects the basic identity of the new financial entity: the dashboard name (e.g., "Sari-Sari Store 2"), an icon to represent it, a starting balance, and which wallet it connects to. This setup flow reinforces the product's architecture — each dashboard is its own financial universe, and you can have as many as you need.

---

## 16. The Cashflow Health Score

One of the most prominent concepts on the Home screen is the "Cashflow Health" indicator. It is a branded assessment of the user's overall financial condition — essentially, is your money situation good right now? In the sample data, the score shows "Healthy" with a green status, accompanied by the net earnings for the month and a small trend line. This health concept is also echoed in the Investment Health card on the Investments page, which rates portfolio ROI and identifies best and worst performers and gives a "Diversification Score." Health framing is a deliberate design choice — it makes financial data feel accessible and actionable rather than abstract.

---

## 17. Scheduled Payments and Debt Integration

Throughout the application, you will notice that transactions are categorized not just as income or expense but also as "Scheduled" or "Debt due." Scheduled payments are recurring obligations the user has set up in advance — things like rent, internet bills, or supplier payments that come every month on the same date. Debt due means a loan payment is coming up or is overdue. Both types show up on the Calendar with special badges, in the Timeline with color-coded dots, and in the Insights alerts feed. This integration across views is what makes the product feel coherent — a debt payment isn't just a single data point in the Debts section; it ripples across the calendar, the insights, the timeline, and the home screen.

---

## 18. The Reporting Ambition

The Reports section hints at a significant ambition. It has placeholder tabs for Profit and Loss, Cashflow Statement, Balance Sheet, Category Analysis, and Custom Reports — all the formal financial statements that accountants produce. The fact that these sections exist in the design, even as shells, tells you where the product wants to go: it wants to be the financial record system for a small business, not just a personal budgeting app. A Profit and Loss statement is something a business owner might need when applying for a bank loan or presenting to a potential investor. By building toward that, Salapex is positioning itself as a serious financial tool, not just a budgeting widget.

---

*This document was generated based on a complete scan of the Salapex (formerly FlowFund) project source code as of June 2025. It reflects the state of the application as a polished front-end prototype with hardcoded sample data.*
