import { describe, expect, it } from "vitest";
import { PUBLIC_PAGES } from "@/content/site-map";
import { SWITCH_AD, SWITCH_AD_FAQ, SWITCH_AD_PATH } from "@/content/switch-ad";
import { isPrivatePath, recordsSource } from "@/lib/tracking";

describe("ad landing page", () => {
  it("stays out of the sitemap", () => {
    expect(PUBLIC_PAGES.map((page) => page.path)).not.toContain(SWITCH_AD_PATH);
  });

  it("is tracked and records where the visitor came from", () => {
    expect(isPrivatePath(SWITCH_AD_PATH)).toBe(false);
    expect(recordsSource(SWITCH_AD_PATH)).toBe(true);
  });

  it("says a card is required and is honest about import limits", () => {
    expect(SWITCH_AD.cardNotice).toMatch(/card required/i);
    const answers = SWITCH_AD_FAQ.map((item) => item.answer).join(" ");
    expect(answers).toContain("Harvest invoices don't move");
    expect(answers).toContain("under the name of the person who runs the import");
  });

  it("never promises refunds, which the Terms don't offer", () => {
    expect(JSON.stringify([SWITCH_AD, SWITCH_AD_FAQ])).not.toMatch(/money.?back|refund/i);
  });
});
