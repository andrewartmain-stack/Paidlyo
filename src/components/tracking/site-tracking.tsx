"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";
import { analyticsUrl, isPrivatePath, landingSource, recordsSource, SOURCE_COOKIE, SOURCE_MAX_AGE } from "@/lib/tracking";

const REDDIT_PIXEL_ID = process.env.NEXT_PUBLIC_REDDIT_PIXEL_ID;

type Rdt = (...args: unknown[]) => void;
declare global {
  interface Window {
    rdt?: Rdt;
  }
}

/** Sends a Reddit pixel event if the pixel is loaded. */
export function trackReddit(event: string) {
  if (REDDIT_PIXEL_ID) window.rdt?.("track", event);
}

function beforeSend(event: BeforeSendEvent): BeforeSendEvent | null {
  const url = analyticsUrl(event.url);
  return url ? { ...event, url } : null;
}

/** Keeps the first source a visitor arrived from (utm tags or referring site) for 30 days. */
function rememberSource() {
  if (document.cookie.split("; ").some((c) => c.startsWith(`${SOURCE_COOKIE}=`))) return;
  const source = landingSource(window.location.search, document.referrer, window.location.hostname);
  if (!source) return;
  document.cookie = `${SOURCE_COOKIE}=${encodeURIComponent(source)}; Max-Age=${SOURCE_MAX_AGE}; Path=/; SameSite=Lax; Secure`;
}

/**
 * Site-wide tracking: Vercel Web Analytics (cookieless), Reddit PageVisit on client-side page
 * changes (the base code is in the HTML of public layouts: RedditPixel) and the first-touch
 * source cookie. Private pages (app, invoice links, invites, auth links) are skipped.
 */
export function SiteTracking() {
  const pathname = usePathname();
  const tracked = !isPrivatePath(pathname);

  useEffect(() => {
    if (recordsSource(pathname)) rememberSource();
  }, [pathname]);

  // The base code in the HTML sends the first PageVisit; later client-side navigations are sent here.
  const firstPage = useRef(true);
  useEffect(() => {
    if (firstPage.current) {
      firstPage.current = false;
      return;
    }
    if (tracked) trackReddit("PageVisit");
  }, [pathname, tracked]);

  return (
    <>
      <Analytics beforeSend={beforeSend} />
    </>
  );
}

/** Fires a Reddit pixel event once per key in this browser (e.g. SignUp per workspace). */
export function RedditEvent({ event, onceKey }: { event: "SignUp" | "Lead"; onceKey: string }) {
  useEffect(() => {
    const key = `paidlyo_rdt_${event}_${onceKey}`;
    try {
      if (localStorage.getItem(key)) return;
      localStorage.setItem(key, "1");
    } catch {
      // Storage blocked: send anyway (may count twice on reload).
    }
    // The pixel loads after hydration; give it a moment.
    const timer = setTimeout(() => trackReddit(event), 1500);
    return () => clearTimeout(timer);
  }, [event, onceKey]);
  return null;
}
