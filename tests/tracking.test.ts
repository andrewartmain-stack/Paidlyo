import { describe, expect, it } from "vitest";
import { analyticsUrl, cleanSource, isPrivatePath, landingSource, recordsSource } from "@/lib/tracking";

describe("private pages", () => {
  it("never tracks the app, invoice links, invites or auth links", () => {
    for (const path of ["/app", "/app/invoices", "/i/abc123", "/join/tok", "/auth/callback", "/reset-password"]) {
      expect(isPrivatePath(path)).toBe(true);
    }
    for (const path of ["/", "/pricing", "/alternatives/harvest", "/invoicing", "/signup", "/subscribe"]) {
      expect(isPrivatePath(path)).toBe(false);
    }
  });

  it("doesn't record a source on later signup steps", () => {
    expect(recordsSource("/alternatives/harvest")).toBe(true);
    expect(recordsSource("/onboarding")).toBe(false);
    expect(recordsSource("/subscribe")).toBe(false);
    expect(recordsSource("/app")).toBe(false);
  });
});

describe("analyticsUrl", () => {
  it("keeps only utm tags", () => {
    expect(analyticsUrl("https://paidlyo.com/pricing?utm_source=reddit&email=a@b.co#x")).toBe("https://paidlyo.com/pricing?utm_source=reddit");
  });

  it("drops private pages", () => {
    expect(analyticsUrl("https://paidlyo.com/i/secret-token")).toBeNull();
  });
});

describe("landingSource", () => {
  it("prefers utm tags", () => {
    expect(landingSource("?utm_source=reddit&utm_medium=paid&utm_campaign=test1&utm_content=harvest", "https://www.reddit.com/", "paidlyo.com")).toBe(
      "reddit / paid / test1 / harvest",
    );
  });

  it("falls back to the referring site", () => {
    expect(landingSource("", "https://www.google.com/search?q=x", "paidlyo.com")).toBe("google.com");
  });

  it("ignores direct visits, own pages, sign-in and checkout returns", () => {
    expect(landingSource("", "", "paidlyo.com")).toBeNull();
    expect(landingSource("", "https://paidlyo.com/pricing", "paidlyo.com")).toBeNull();
    expect(landingSource("", "https://accounts.google.com/", "paidlyo.com")).toBeNull();
    expect(landingSource("", "https://checkout.stripe.com/c/pay", "paidlyo.com")).toBeNull();
  });

  it("strips unsafe characters", () => {
    expect(cleanSource("reddit<script>; x=1")).toBe("redditscript x1");
  });
});
