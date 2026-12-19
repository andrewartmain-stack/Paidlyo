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
  title: "Move from Harvest in minutes",
  description: `Upload one Harvest report and your clients, projects and hours come with you. Then track time and invoice it for ${PRICE} per person a month.`,
  cta: `Start your ${PLAN.trialDays}-day free trial`,
  cardNotice: `Card required. Nothing is charged for ${PLAN.trialDays} days, and you can cancel before then.`,
  screenshot: {
    src: "/screenshots/timesheet.jpg",
    alt: "Paidlyo timesheet showing a day of tracked hours by project, with the week's totals above",
    width: 1599,
    height: 899,
  },
  stepsTitle: "Three steps and you're moved",
  steps: [
    {
      title: "Export from Harvest",
      text: "Open Reports → Detailed time, choose the period and export it as a CSV.",
    },
    {
      title: "Check the preview",
      text: "Upload the file to Paidlyo. You see every new client, project and task before anything is saved.",
    },
    {
      title: "Import and carry on",
      text: "Confirm, then start the timer or turn your unbilled hours into an invoice.",
    },
  ],
  priceTitle: `${PRICE} per person a month`,
  priceText: "One plan with every feature, and unlimited clients, projects and invoices.",
  included: [
    "Timer and weekly timesheets",
    "Invoices from tracked time",
    "Project budgets with alerts",
    "Weekly timesheet approvals",
    "Time, unbilled and outstanding reports",
    "Multiple currencies",
  ],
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
