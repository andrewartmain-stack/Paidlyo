/*
 * Marketing attribution and analytics rules, shared by the browser tracker and the server.
 * Private pages (the app, client invoice links, invite and auth links) are never tracked: their
 * URLs can contain tokens and they belong to customers, not visitors.
 */

/** First-touch source of a visitor, read when their workspace is created (Telegram alert). */
export const SOURCE_COOKIE = "paidlyo_src";
export const SOURCE_MAX_AGE = 60 * 60 * 24 * 30;
const SOURCE_MAX_LENGTH = 120;

/** Sites that send people back mid-signup (sign-in, checkout): not where they came from. */
const IGNORED_REFERRERS = ["accounts.google.com", "checkout.stripe.com", "billing.stripe.com", "supabase.co"];

/** Signup steps after the first visit: too late to learn where a visitor came from. */
const NO_SOURCE_PATHS = ["/onboarding", "/subscribe"];

export function recordsSource(pathname: string): boolean {
  return !isPrivatePath(pathname) && !NO_SOURCE_PATHS.includes(pathname);
}

const PRIVATE_PREFIXES = ["/app", "/i/", "/join", "/auth", "/reset-password", "/api"];

export function isPrivatePath(pathname: string): boolean {
  return PRIVATE_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(prefix.endsWith("/") ? prefix : `${prefix}/`));
}

/** URL sent to analytics: private pages dropped, query reduced to the utm_* tags. */
export function analyticsUrl(raw: string): string | null {
  const url = new URL(raw);
  if (isPrivatePath(url.pathname)) return null;
  const kept = new URLSearchParams();
  for (const [key, value] of url.searchParams) if (key.startsWith("utm_")) kept.append(key, value);
  url.search = kept.toString();
  url.hash = "";
  return url.toString();
}

/** Letters, digits and a few separators only, so the value is safe in a cookie and a message. */
export function cleanSource(value: string | undefined | null): string | null {
  if (!value) return null;
  const clean = value.replace(/[^\w .:/@-]/g, "").trim().slice(0, SOURCE_MAX_LENGTH);
  return clean || null;
}

/**
 * Where a visitor came from: "reddit / paid / test1 / harvest" from utm tags, else the
 * referring site ("google.com"). Null for direct visits and internal navigation.
 */
export function landingSource(search: string, referrer: string, ownHost: string): string | null {
  const params = new URLSearchParams(search);
  const utm = ["utm_source", "utm_medium", "utm_campaign", "utm_content"].map((key) => params.get(key)).filter(Boolean);
  if (params.get("utm_source")) return cleanSource(utm.join(" / "));
  if (!referrer) return null;
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, "");
    const own = ownHost.replace(/^www\./, "");
    if (!host || host === own || IGNORED_REFERRERS.some((ignored) => host === ignored || host.endsWith(`.${ignored}`))) return null;
    return cleanSource(host);
  } catch {
    return null;
  }
}
