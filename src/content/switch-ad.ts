import type { FaqItem } from "./landing";
import { formatPlanPrice, PLAN } from "./pricing";

/*
 * Copy for /switch-from-harvest, the landing page for paid ads (noindex, not in the sitemap).
 * Import facts must match src/features/import (what is created, what is skipped, whose name).
 */

export const SWITCH_AD_PATH = "/switch-from-harvest";

const PRICE = formatPlanPrice(PLAN.monthlyCents);

export const SWITCH_AD = {
  metaTitle: "Move from Harvest to Paidlyo in Minutes | Paidlyo",
  metaDescription: `Upload your Harvest time report, check the preview and carry on tracking and invoicing. ${PRICE} per person a month, with a ${PLAN.trialDays}-day free trial.`,
  cta: "Start free trial",
  /** Shown under every sign-up form: nobody should find out about the card at checkout. */
  cardNotice: `${PLAN.trialDays} days free. Card required, $0 charged today.`,
  hero: {
    eyebrow: "For teams moving off Harvest",
    title: "Leave Harvest without losing your hours",
    description: `Upload one Harvest report and your clients, projects and tracked time move with you. Timesheets, budgets and invoices for ${PRICE} per person a month.`,
  },
  move: {
    title: "Your history moves in three steps",
    description: "You see exactly what will be created before anything is saved.",
    steps: [
      { title: "Export from Harvest", text: "Open Reports → Detailed time and export it as a CSV." },
      { title: "Check the preview", text: "Upload the file and review the new clients, projects and tasks." },
      { title: "Import and carry on", text: "Confirm, then start a timer or invoice your unbilled hours." },
    ],
  },
  benefits: {
    title: "Everything between the first hour and the paid invoice",
    items: [
      {
        title: "Track the week without chasing anyone",
        text: "Use a timer or fill in the week. Every billable hour gets its rate automatically.",
        points: ["Day and week views", "Weekly approvals", "Project budgets with alerts at 80%"],
        image: {
          src: "/screenshots/timesheet.jpg",
          alt: "Paidlyo timesheet with a day of tracked hours by project and the week's totals",
          width: 1599,
          height: 899,
        },
      },
      {
        title: "Turn unbilled hours into an invoice",
        text: "Pick a client and their unbilled time becomes invoice lines. Edit any line, then send a link your client can open without an account.",
        points: ["Grouped by task, project or entry", "Your logo and details", "Hours are never billed twice"],
        image: {
          src: "/screenshots/invoice-new.jpg",
          alt: "New invoice in Paidlyo for a client with 51 unbilled hours worth $7,270",
          width: 1637,
          height: 919,
        },
      },
      {
        title: "Know who still owes you",
        text: "Unbilled work, unpaid invoices and this month's payments are the first things you see.",
        points: ["Overdue invoices at a glance", "Partial payments", "CSV export of your data"],
        image: {
          src: "/screenshots/dashboard.jpg",
          alt: "Paidlyo dashboard with hours this week, unbilled time, outstanding invoices and payments",
          width: 1659,
          height: 931,
        },
      },
    ],
  },
  offer: {
    title: "One plan. Everything included.",
    description: "Unlimited clients, projects and invoices. No feature tiers and no per-invoice fees.",
    included: [
      "Import from Harvest",
      "Timer and weekly timesheets",
      "Invoices from tracked time",
      "Project budgets and alerts",
      "Timesheet approvals",
      "Reports and CSV export",
    ],
    /** Our promise is the free trial itself. The Terms don't offer refunds, so never call it money-back. */
    promiseTitle: `Not for you? Pay $0.`,
    promiseText: `Cancel in Settings → Billing before your ${PLAN.trialDays}-day trial ends and you won't be charged.`,
    timeline: [
      { when: "Today", text: "Add a card and get every feature. You're charged $0." },
      { when: "During the trial", text: "Import your Harvest data, track time and send real invoices." },
      { when: `After ${PLAN.trialDays} days`, text: `Your plan starts at ${PRICE} per person a month, unless you've cancelled.` },
    ],
  },
  contact: {
    title: "Questions before you switch?",
    text: "Write to us and tell us how your team uses Harvest. If Paidlyo isn't a fit, we'll say so.",
    email: "support@paidlyo.com",
  },
  final: {
    title: "Bring your hours. Send your next invoice from Paidlyo.",
    description: `Try the whole product free for ${PLAN.trialDays} days.`,
  },
  disclaimer: "Harvest is a trademark of its owner. Paidlyo isn't affiliated with or endorsed by Harvest.",
} as const;

export const SWITCH_AD_FAQ: FaqItem[] = [
  {
    question: "What moves over from Harvest?",
    answer:
      "Clients, projects, tasks and time entries with their notes and project rates. Harvest invoices don't move, so keep a copy of those. Time you already invoiced in Harvest is skipped unless you choose to include it as non-billable.",
  },
  {
    question: "Can I bring my whole team's hours?",
    answer:
      "Yes, with one limit: all imported hours are saved under the name of the person who runs the import. Invite your team afterwards and their new hours are tracked under their own names.",
  },
  {
    question: "Why do you ask for a card?",
    answer: `It starts your subscription when the trial ends, so your work isn't interrupted. Nothing is charged for ${PLAN.trialDays} days. Cancel before then in Settings → Billing and you pay nothing.`,
  },
  {
    question: "Does it connect to QuickBooks or Xero?",
    answer: "Not yet. You can export time entries, unbilled time and outstanding invoices as CSV files.",
  },
];
