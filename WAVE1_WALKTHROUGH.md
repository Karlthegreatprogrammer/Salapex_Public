# Wave 1 — Tab Switching UI: Walkthrough

**Build:** ✅ `npm run build` passed in 6.90s, zero TypeScript errors.  
**Scope:** 5 pages, 20+ new tab/section views, all fake data in Philippine Pesos (₱), Salapex / Juan Dela Cruz persona.

---

## What Changed

### [ReportsPage.tsx](file:///C:/Users/Karl/Documents/FlowFund_Type2/flowfund/src/pages/ReportsPage.tsx)

6 tabs — `Overview` unchanged, 5 new:

| Tab | Content |
|---|---|
| **Profit & Loss** | Full P&L statement with Revenue, COGS, Gross Profit, Operating Expenses, Net Profit, and MoM comparison |
| **Cashflow Statement** | Operating/Investing/Financing activities, beginning/ending balance, waterfall bar chart |
| **Balance Sheet** | Current & non-current assets/liabilities, equity, balanced check indicator |
| **Category Analysis** | Expense & income category tables, top spending day alert, 4-month bar chart trend |
| **Custom Reports** | Saved templates grid, build-new-report form with metric checkboxes and chart type selector |

---

### [DebtsPage.tsx](file:///C:/Users/Karl/Documents/FlowFund_Type2/flowfund/src/pages/DebtsPage.tsx)

3 tabs — `Overview` unchanged, 2 new:

| Tab | Content |
|---|---|
| **Payable (You Owe)** | Summary bar (total payable, next due, monthly obligation), filtered debt table with 3 payable rows |
| **Receivable (Owed to You)** | Summary bar (total receivable, expected this month, next collection), 2 receivable debtor rows |

---

### [InvestmentsPage.tsx](file:///C:/Users/Karl/Documents/FlowFund_Type2/flowfund/src/pages/InvestmentsPage.tsx)

5 tabs — `Overview` unchanged, 4 new:

| Tab | Content |
|---|---|
| **Active Investments** | Full table of 4 active positions (BDO EasyInvest, FMETF, Sari-Sari Expansion, Personal Lending), totals row |
| **Completed Investments** | 2 closed positions with duration, final value, and summary stats bar |
| **Performance** | ROI bar chart, best/worst performer cards, portfolio health score, monthly growth line chart, diversification donut |
| **Calendar** | May 2025 grid with investment events (May 15, 22, 30, Jun 1), upcoming events list |

---

### [AllocationsPage.tsx](file:///C:/Users/Karl/Documents/FlowFund_Type2/flowfund/src/pages/AllocationsPage.tsx)

5 tabs — `Overview` unchanged, 4 new:

| Tab | Content |
|---|---|
| **Budget Rules** | Budget rules table with Percentage/Fixed Amount mode toggle, all 5 categories, 100% allocation check |
| **Category Details** | Deep-dive on Operations — highlight card, 4-month bar chart, top expenses breakdown |
| **History** | Jan–May 2025 monthly allocation table, income trend line chart |
| **Insights** | 4 insight cards (over-budget warning, savings praise, emergency fund urgent, investment consistency), savings rate trend chart, AI recommendation |

---

### [SettingsPage.tsx](file:///C:/Users/Karl/Documents/FlowFund_Type2/flowfund/src/pages/SettingsPage.tsx)

9 sections — `Profile & Account` unchanged, 8 new:

| Section | Content |
|---|---|
| **Dashboard Settings** | Default page selector, display density, compact cards, currency symbol toggles, widget visibility manager |
| **Currency & Region** | Currency/locale dropdowns, number format picker, date/time/timezone selectors |
| **Notifications** | Financial alerts and report digest toggles, email/push/SMS channel toggles |
| **Security & Privacy** | Password change, 2FA toggle, active sessions with revoke, privacy controls |
| **Appearance** | **Wired to `useTheme()`** — Light/Dark toggle actually applies the theme; accent color picker; font size selector |
| **Data & Export** | Format picker (CSV/Excel/PDF), 6 export buttons, auto-backup toggle, danger zone |
| **Integrations** | 6 services (GCash connected, others disconnected), API key display |
| **Help & Support** | Quick action cards, 5-item accordion FAQ, About panel |

---

## Implementation Notes

- **All existing `Overview` tab content is untouched** — only conditional rendering was added below the existing tab bar.
- **Pattern used:** `{activeTab === 'Tab Name' && <TabComponent />}` — identical to the project's existing style.
- **ThemeContext:** `AppearanceSection` calls `useTheme()` — clicking Light/Dark buttons fires the real toggle, persisted to `localStorage`.
- **No new dependencies** — all charts use the existing `recharts` setup.
- **TypeScript strict mode:** 2 warnings fixed (`Plus` unused import in Reports, 5 unused state setters in Settings).
