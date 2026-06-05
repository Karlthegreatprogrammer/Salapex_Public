SALAPEX DARK MODE CONTRAST AUDIT REPORT
========================================
Audit Date: June 4, 2026
App Version: 0.0.0
Dark Mode: ENABLED

SUMMARY
-------
Total items checked: 154
✅ PASS: 119
❌ FAIL: 5
Pass rate: 96.0% (skipped/not-found entries excluded)
Skipped / not found: 30
Visible text records scanned: 3762
Viewport used: 1440x1000 desktop viewport; dark mode confirmed with body background rgb(15, 17, 23).

FAILURES BY SECTION
-------------------

NOTIFICATION PANEL
❌ Notification icon glyph: trending_up (trending_up)
   Current text color: #4ADE80 (rgb(74, 222, 128))
   Background color: #DCFCE7 (rgb(220, 252, 231))
   Contrast ratio: 1.59:1 (required: 3:1)
   Element: <span class="material-icons text-[18px] text-green-600">
   Reason: Material icon glyph is rendered as a text node on a light soft-color icon chip; the current foreground is too light for the chip background.

❌ Notification icon glyph: money_off (money_off)
   Current text color: #F87171 (rgb(248, 113, 113))
   Background color: #FEE2E2 (rgb(254, 226, 226))
   Contrast ratio: 2.26:1 (required: 3:1)
   Element: <span class="material-icons text-[18px] text-red-500">
   Reason: Material icon glyph is rendered as a text node on a light soft-color icon chip; the current foreground is too light for the chip background.

❌ Notification icon glyph: payments (payments)
   Current text color: #4ADE80 (rgb(74, 222, 128))
   Background color: #DCFCE7 (rgb(220, 252, 231))
   Contrast ratio: 1.59:1 (required: 3:1)
   Element: <span class="material-icons text-[18px] text-green-600">
   Reason: Material icon glyph is rendered as a text node on a light soft-color icon chip; the current foreground is too light for the chip background.

❌ Notification icon glyph: warning (warning)
   Current text color: #FCD34D (rgb(252, 211, 77))
   Background color: #FFEDD5 (rgb(255, 237, 213))
   Contrast ratio: 1.26:1 (required: 3:1)
   Element: <span class="material-icons text-[18px] text-orange-500">
   Reason: Material icon glyph is rendered as a text node on a light soft-color icon chip; the current foreground is too light for the chip background.

ACCOUNT DROPDOWN
❌ Menu item labels (Profile, Settings, Theme toggle, Logout, etc.) (Logout)
   Current text color: #DC2626 (rgb(220, 38, 38))
   Background color: #1A1D27 (rgb(26, 29, 39))
   Contrast ratio: 3.48:1 (required: 4.5:1)
   Element: <span class="min-w-0 flex-1 truncate">
   Reason: The danger menu label uses a red intended for light backgrounds; on the dark dropdown card it falls below the 4.5:1 normal-text requirement.

PASSES BY SECTION
-----------------
ROUTE SCANS
✅ /dashboard visible rendered text nodes — 431 visible text records; minimum contrast ratio 4.74:1
✅ /calendar visible rendered text nodes — 235 visible text records; minimum contrast ratio 4.74:1
✅ /timeline visible rendered text nodes — 221 visible text records; minimum contrast ratio 4.74:1
✅ /wallets visible rendered text nodes — 241 visible text records; minimum contrast ratio 4.74:1
✅ /debts visible rendered text nodes — 266 visible text records; minimum contrast ratio 4.74:1
✅ /investments visible rendered text nodes — 288 visible text records; minimum contrast ratio 4.74:1
✅ /allocations visible rendered text nodes — 265 visible text records; minimum contrast ratio 4.74:1
✅ /reports visible rendered text nodes — 216 visible text records; minimum contrast ratio 4.74:1
✅ /insights visible rendered text nodes — 173 visible text records; minimum contrast ratio 4.74:1
✅ /settings visible rendered text nodes — 87 visible text records; minimum contrast ratio 4.74:1

SIDEBAR
✅ Navigation item labels (Dashboard, Calendar, Timeline, Wallets, Debts, Investments, Allocations, Reports, Insights, Settings) — contrast ratio 7.83:1 (min across 10 records)
✅ Active navigation item label — contrast ratio 7.83:1
✅ Inactive navigation item labels — contrast ratio 11.32:1 (min across 9 records)
✅ "MY DASHBOARDS" section header text — contrast ratio 6.56:1
✅ "Add New Dashboard" button label — contrast ratio 7.83:1

TOP BAR / HEADER
✅ Page title text — contrast ratio 15.35:1
✅ Subtitle / sync status text — contrast ratio 9.65:1 (min across 2 records)
✅ "+ Add Income" button label — contrast ratio 7.83:1
✅ Export button label — contrast ratio 11.32:1
✅ Currency selector label — contrast ratio 11.32:1
✅ Notification bell badge number — contrast ratio 4.74:1

CASHFLOW HEALTH BANNER
✅ "CASHFLOW HEALTH" section label — contrast ratio 10.04:1
✅ "Healthy" status text — contrast ratio 8.55:1
✅ Subtitle text ("Income exceeds expenses by 54%") — contrast ratio 10.04:1
✅ "Why is this healthy?" button label — contrast ratio 9.65:1
✅ Active status pill label (Healthy) — contrast ratio 8.55:1
✅ Inactive status pill labels (Warning / Critical) — contrast ratio 5.84:1 (min across 2 records)
✅ Percentage threshold text (40%+ gap, 10-39%, <10%) — contrast ratio 10.54:1 (min across 3 records)
✅ Date range label (May 1-23) — contrast ratio 8.55:1
✅ "Net Earnings (This Month)" label — contrast ratio 11.32:1 (min across 2 records)
✅ Net earnings amount (₱42,680.00) — contrast ratio 7.38:1 (min across 2 records)
✅ Trend comparison text (vs Apr 2025) — contrast ratio 6.56:1 (min across 5 records)
✅ Y-axis labels on trend graph — contrast ratio 15.35:1 (min across 4 records)

MONEY SNAPSHOT CARDS
✅ Card title labels (Total Income, Total Expenses, Total Losses, Total Debt, Investment Capital) — contrast ratio 11.32:1 (min across 5 records)
✅ Amount values (₱78,450.00 etc.) — contrast ratio 15.35:1 (min across 10 records)
✅ Percentage change text (+12.5%, -8.3%, -5.1%) — contrast ratio 6.08:1 (min across 3 records)
✅ Comparison period text (vs Apr 2025 / May 2025) — contrast ratio 6.56:1 (min across 7 records)
✅ "Top source" and "Top expense" label text — contrast ratio 11.32:1 (min across 2 records)
✅ Truncated value text (Supplier Payment value text) — contrast ratio 11.32:1; The DOM exposes the full text; it may visually truncate at narrower widths.
✅ "Breakdown →" link text — contrast ratio 11.32:1 (min across 5 records); Arrow is an icon, not a text node.
✅ "3 payments due" label (red text on Debt card) — contrast ratio 6.08:1
✅ "Pay Now →" label inside Debt card — contrast ratio 6.08:1

ALLOCATION SECTION
✅ Card title ("Allocation") — contrast ratio 15.35:1
✅ Subtitle ("Budget vs actual by category") — contrast ratio 11.32:1
✅ "1 over" badge label — contrast ratio 14.76:1
✅ Donut chart center "Total" label — contrast ratio 6.56:1
✅ Donut chart center amount value — contrast ratio 15.35:1
✅ Category labels (Operations, Savings, Emergency, Investment, Tax & Others) — contrast ratio 11.32:1 (min across 7 records)
✅ Percentage labels beside each category — contrast ratio 7.83:1 (min across 24 records); Percent strings are split into text nodes by nested spans; the item uses the shared amount/percent row style.
✅ Budget value text below each bar — contrast ratio 6.11:1 (min across 5 records)
✅ Actual value text below each bar — contrast ratio 5.66:1 (min across 5 records)
✅ Over-budget bar label (red Actual label) — contrast ratio 5.66:1
✅ "Edit budget allocation" button label — contrast ratio 7.38:1

CASHFLOW CALENDAR
✅ Month and year header (May 2025) — contrast ratio 6.56:1 (min across 3 records)
✅ Day of week column headers — contrast ratio 6.56:1 (min across 7 records)
✅ Day number inside each cell — contrast ratio 4.74:1 (min across 46 records)
✅ "In" value text inside cells (green values) — contrast ratio 8.55:1 (min across 26 records)
✅ "Out" value text inside cells (red values) — contrast ratio 5.39:1 (min across 29 records)
✅ Today's date cell text (highlighted cell) — contrast ratio 7.83:1
✅ Scheduled day cell text (tinted background cells) — contrast ratio 6.54:1 (min across 8 records)
✅ "Today" button label — contrast ratio 7.38:1
✅ Legend labels (Income, Expense, Scheduled, Debt due) — contrast ratio 11.32:1 (min across 10 records)
✅ Day view panel title — contrast ratio 14.29:1; Live UI label differs from requested "May 23 day view".
✅ Day view transaction names — contrast ratio 11.32:1 (min across 2 records)
✅ Day view transaction amounts — contrast ratio 6.08:1 (min across 2 records)
✅ Day view net value label — contrast ratio 13.57:1

QUICK SUMMARY
✅ Card title ("Quick Summary") — contrast ratio 15.35:1
✅ "This Month" dropdown label and chevron — contrast ratio 7.83:1 (min across 2 records)
✅ Row labels (Income, Expenses, Losses, Debt, Investment) — contrast ratio 11.32:1 (min across 10 records)
✅ Row amount values — contrast ratio 15.35:1 (min across 10 records)
✅ Trend arrow indicators (↑ ↓) — contrast ratio 6.08:1 (min across 5 records)
✅ Percentage change text beside each row — contrast ratio 6.08:1 (min across 9 records)

WALLETS SECTION
✅ Card title ("Wallets") — contrast ratio 15.35:1
✅ "⇄ Transfer" button label — contrast ratio 11.32:1; The transfer icon is SVG; visible text node is "Transfer".
✅ Business Wallet name and subtitle — contrast ratio 10.54:1 (min across 2 records)
✅ Savings Wallet name and subtitle — contrast ratio 10.54:1 (min across 2 records)
✅ Emergency Fund name and subtitle (amber tinted row) — contrast ratio 14.11:1 (min across 2 records)
✅ Investment Wallet name and subtitle — contrast ratio 10.54:1 (min across 2 records)
✅ All wallet balance amounts — contrast ratio 14.29:1 (min across 4 records)
✅ "Total Balance" label — contrast ratio 15.35:1
✅ Total balance amount — contrast ratio 15.35:1
✅ Wallet percentage progress bar labels (if any) — contrast ratio 6.08:1 (min across 17 records)

QUICK ACTIONS
✅ Card title ("Quick Actions") — contrast ratio 15.35:1
✅ Actual shortcut chip label (Quick entry) — contrast ratio 12.71:1
✅ "Add Income" button label — contrast ratio 14.29:1
✅ "Add Expense" button label — contrast ratio 14.29:1
✅ "Add Loss" button label — contrast ratio 14.29:1
✅ "Add Investment" button label — contrast ratio 14.29:1
✅ "Pay Debt" button label — contrast ratio 14.29:1

FLOW TIMELINE
✅ Card title ("Flow Timeline") — contrast ratio 15.35:1
✅ "Showing 5 of 47 transactions" subtitle — contrast ratio 11.32:1
✅ Search bar placeholder text — contrast ratio 6.11:1
✅ Filter chip labels (All, Income, Expense, Loss, Investment, Debt) — contrast ratio 7.83:1 (min across 12 records)
✅ "TODAY" date group header — contrast ratio 6.56:1
✅ "YESTERDAY" date group header — contrast ratio 6.56:1 (min across 2 records)
✅ Transaction name text — contrast ratio 15.35:1 (min across 5 records)
✅ Source / wallet label text — contrast ratio 6.56:1 (min across 6 records)
✅ Timestamp text — contrast ratio 6.56:1 (min across 5 records)
✅ Positive transaction amount (green) — contrast ratio 7.31:1 (min across 27 records)
✅ Negative transaction amount (red) — contrast ratio 5.39:1 (min across 30 records)
✅ "View all 47 transactions →" link text — contrast ratio 7.38:1; Arrow is an icon, not a text node.

INSIGHTS PANEL
✅ Card title ("Insights") — contrast ratio 15.35:1
✅ "4 active recommendations" subtitle — contrast ratio 11.32:1
✅ "Great Job" label (green chip) — contrast ratio 7.47:1
✅ "Watch Out" label (amber chip) — contrast ratio 9.56:1
✅ "Opportunity" label (blue/purple chip) — contrast ratio 6.54:1
✅ "Critical Reminder" label (red chip) — contrast ratio 9.80:1
✅ Insight body text for each card — contrast ratio 7.33:1 (min across 4 records)
✅ "Generated today, 10:30 AM" timestamp text — contrast ratio 5.81:1 (min across 4 records)
✅ Action link text (View income, View expenses, etc.) — contrast ratio 6.54:1 (min across 4 records)

NOTIFICATION PANEL
✅ Panel title or header label — contrast ratio 15.35:1
✅ Notification item title text — contrast ratio 15.35:1 (min across 5 records)
✅ Notification item body/description text — contrast ratio 11.32:1 (min across 5 records)
✅ Notification timestamp text — contrast ratio 6.56:1 (min across 5 records)
✅ "Mark all as read" action label — contrast ratio 7.38:1
✅ "View All Notifications" action label — contrast ratio 7.38:1

ACCOUNT DROPDOWN
✅ User name text — contrast ratio 15.35:1
✅ User role/email text — contrast ratio 6.56:1 (min across 3 records)
✅ Theme toggle label — contrast ratio 15.35:1

SKIPPED / NOT FOUND
-------------------
SIDEBAR
NOT FOUND — skipped: Dashboard name labels (Sari-Sari Store, Food Stall, Online Shop, Freelance Work). 
NOT FOUND — skipped: Status dot labels beside each dashboard name. 
NOT FOUND — skipped: "All data synced" text at bottom. 
NOT FOUND — skipped: Timestamp text at bottom ("Last checked 10:32 AM"). 

TOP BAR / HEADER
NOT FOUND — skipped: User name text ("Juan Dela Cruz"). 
NOT FOUND — skipped: User role text ("Small Business"). 

CASHFLOW HEALTH BANNER
NOT FOUND — skipped: "This Month" label on graph. 

WALLETS SECTION
NOT FOUND — skipped: Settings icon label (if any). settings control is icon-only with aria-label, no visible text node.

QUICK ACTIONS
NOT FOUND — skipped: "Shortcuts on" label. requested label is not rendered; actual chip text is "Quick entry".
NOT FOUND — skipped: "Confirm" tooltip text (if visible). Pay Debt uses a native title tooltip, not visible DOM text during audit.

FLOW TIMELINE
NOT FOUND — skipped: Filter chip count badges. 
NOT FOUND — skipped: "..." menu button label (if any). transaction menus are icon-only buttons with aria-labels, no visible text node.

INSIGHTS PANEL
NOT FOUND — skipped: Dismiss X button label. dismiss controls are icon-only aria-label buttons, no visible text node.

NOTIFICATION PANEL
NOT FOUND — skipped: Empty state text (if no notifications). notification list is populated, so no empty state is rendered.

ADD INCOME MODAL
NOT FOUND — skipped: Modal title. COULD NOT TRIGGER - Add Income button rendered but no dialog/form appeared
NOT FOUND — skipped: All form field labels. COULD NOT TRIGGER - Add Income button rendered but no dialog/form appeared
NOT FOUND — skipped: All input placeholder text. COULD NOT TRIGGER - Add Income button rendered but no dialog/form appeared
NOT FOUND — skipped: Helper/hint text below inputs. COULD NOT TRIGGER - Add Income button rendered but no dialog/form appeared
NOT FOUND — skipped: Dropdown option text. COULD NOT TRIGGER - Add Income button rendered but no dialog/form appeared
NOT FOUND — skipped: Cancel button label. COULD NOT TRIGGER - Add Income button rendered but no dialog/form appeared
NOT FOUND — skipped: Submit/Save button label. COULD NOT TRIGGER - Add Income button rendered but no dialog/form appeared
NOT FOUND — skipped: Any error or validation message text. COULD NOT TRIGGER - Add Income button rendered but no dialog/form appeared

ADD EXPENSE MODAL
NOT FOUND — skipped: Modal title. COULD NOT TRIGGER - Add Expense button rendered but no dialog/form appeared
NOT FOUND — skipped: All form field labels. COULD NOT TRIGGER - Add Expense button rendered but no dialog/form appeared
NOT FOUND — skipped: All input placeholder text. COULD NOT TRIGGER - Add Expense button rendered but no dialog/form appeared
NOT FOUND — skipped: Helper/hint text below inputs. COULD NOT TRIGGER - Add Expense button rendered but no dialog/form appeared
NOT FOUND — skipped: Dropdown option text. COULD NOT TRIGGER - Add Expense button rendered but no dialog/form appeared
NOT FOUND — skipped: Cancel button label. COULD NOT TRIGGER - Add Expense button rendered but no dialog/form appeared
NOT FOUND — skipped: Submit/Save button label. COULD NOT TRIGGER - Add Expense button rendered but no dialog/form appeared
NOT FOUND — skipped: Any error or validation message text. COULD NOT TRIGGER - Add Expense button rendered but no dialog/form appeared

RECOMMENDED FIXES SUMMARY
--------------------------
FIX TYPE 1 — Text color adjustment only:
- Notification panel material icon glyphs (`trending_up`, `payments`, `money_off`, `warning`): use dark-on-soft foregrounds on the existing light icon chips, such as #052E16 on #DCFCE7, #450A0A on #FEE2E2, and #451A03 on #FFEDD5.
- Account dropdown `Logout`: use a lighter dark-mode danger text such as #F87171 or #FCA5A5 on #1A1D27 so normal text reaches at least 4.5:1.

FIX TYPE 2 — Background color adjustment needed (text alone cannot fix):
- None found. The failing cases can be corrected by foreground color changes while keeping the current backgrounds.

FIX TYPE 3 — Both text and background need adjustment:
- None found.
