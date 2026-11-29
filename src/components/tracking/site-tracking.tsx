"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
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
 * Site-wide tracking: Vercel Web Analytics (cookieless), the Reddit pixel (only when
 * NEXT_PUBLIC_REDDIT_PIXEL_ID is set) and the first-touch source cookie. Private pages
 * (app, invoice links, invites, auth links) are skipped.
 */
export function SiteTracking() {
  const pathname = usePathname();
  const tracked = !isPrivatePath(pathname);

  useEffect(() => {
    if (recordsSource(pathname)) rememberSource();
  }, [pathname]);

  // The base code sends the first PageVisit; later client-side navigations are sent here.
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
      {REDDIT_PIXEL_ID && tracked && (
        <Script id="reddit-pixel" strategy="afterInteractive">
          {`!function(w,d){if(!w.rdt){var p=w.rdt=function(){p.sendEvent?p.sendEvent.apply(p,arguments):p.callQueue.push(arguments)};p.callQueue=[];var t=d.createElement("script");t.src="https://www.redditstatic.com/ads/pixel.js?pixel_id="+${JSON.stringify(encodeURIComponent(REDDIT_PIXEL_ID))},t.async=!0;var s=d.getElementsByTagName("script")[0];s.parentNode.insertBefore(t,s)}}(window,document);rdt('init',${JSON.stringify(REDDIT_PIXEL_ID)});rdt('track','PageVisit');`}
        </Script>
      )}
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
