import Link from "next/link";
import { Logo } from "@/components/app-shell/logo";
import { RedditPixel } from "@/components/tracking/reddit-pixel";
import { LEGAL_LINKS } from "@/content/landing";

/** Fully static, like the marketing pages. */
export const ensureStatic = "navigation";

/** Landing pages for paid ads: no site menu, so the trial button is the one thing to click. */
export default function AdsLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-svh flex-col bg-background">
      <RedditPixel />
      <header className="mx-auto w-full max-w-6xl px-4 py-5 sm:px-6">
        <Logo href="/" animated className="inline-flex" />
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
