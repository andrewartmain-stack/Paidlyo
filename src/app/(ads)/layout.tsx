import Link from "next/link";
import { Logo } from "@/components/app-shell/logo";
import { RedditPixel } from "@/components/tracking/reddit-pixel";
import { buttonVariants } from "@/components/ui/button";
import { LEGAL_LINKS } from "@/content/landing";
import { SWITCH_AD } from "@/content/switch-ad";

/** Fully static, like the marketing pages. */
export const ensureStatic = "navigation";

/** Landing pages for paid ads: no site menu, so starting the trial is the one thing to do. */
export default function AdsLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-svh flex-col bg-background">
      <RedditPixel />
      <header className="sticky top-0 z-50 border-b border-foreground/5 bg-cream/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Logo href="/" animated className="inline-flex" />
          <Link href="/signup" className={buttonVariants({ className: "rounded-full" })}>
            {SWITCH_AD.cta}
          </Link>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t">
        <ul className="mx-auto flex max-w-6xl gap-6 px-4 py-6 text-sm text-muted-foreground sm:px-6">
          {LEGAL_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-foreground">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}
