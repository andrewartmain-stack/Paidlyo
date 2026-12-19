import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Faq, Steps } from "@/components/marketing/sections";
import { buttonVariants } from "@/components/ui/button";
import { SWITCH_AD, SWITCH_AD_FAQ, SWITCH_AD_PATH } from "@/content/switch-ad";
import { marketingMetadata } from "@/lib/seo";

/** noindex: /alternatives/harvest is the page meant for search. */
export const metadata: Metadata = marketingMetadata({
  title: SWITCH_AD.metaTitle,
  description: SWITCH_AD.metaDescription,
  path: SWITCH_AD_PATH,
  noindex: true,
});

function TrialCta() {
  return (
    <div className="flex flex-col items-start gap-3">
      <Link href="/signup" className={buttonVariants({ size: "lg", className: "h-12 px-6 text-base" })}>
        {SWITCH_AD.cta}
        <ArrowRight aria-hidden />
      </Link>
      <p className="text-sm text-muted-foreground">{SWITCH_AD.cardNotice}</p>
    </div>
  );
}

export default function SwitchFromHarvestPage() {
  return (
    <>
      <section
        aria-labelledby="switch-title"
        className="mx-auto grid max-w-6xl gap-10 px-4 pt-6 pb-16 sm:px-6 sm:pt-12 sm:pb-24 lg:grid-cols-[1fr_1.25fr] lg:items-center"
      >
        <div className="flex flex-col gap-6">
          <h1 id="switch-title" className="text-4xl leading-tight text-balance sm:text-5xl">
            {SWITCH_AD.title}
          </h1>
          <p className="text-lg text-muted-foreground">{SWITCH_AD.description}</p>
          <TrialCta />
        </div>
        {/* The screenshot includes its own browser bar, so it isn't wrapped in ScreenshotFrame. */}
        <Image
          src={SWITCH_AD.screenshot.src}
          alt={SWITCH_AD.screenshot.alt}
          width={SWITCH_AD.screenshot.width}
          height={SWITCH_AD.screenshot.height}
          preload
          quality={90}
          sizes="(min-width: 1024px) 640px, 100vw"
          className="h-auto w-full rounded-2xl border shadow-[0_24px_60px_-30px_rgb(14_15_12/0.35)]"
        />
      </section>

      <Steps id="how-to-switch" title={SWITCH_AD.stepsTitle} items={SWITCH_AD.steps} />

      <section
        aria-labelledby="price-title"
        className="mx-auto grid max-w-6xl gap-10 px-4 pt-16 sm:px-6 sm:pt-20 md:grid-cols-2 md:items-center"
      >
        <div className="flex flex-col gap-5">
          <h2 id="price-title" className="text-3xl">
            {SWITCH_AD.priceTitle}
          </h2>
          <p className="text-lg text-muted-foreground">{SWITCH_AD.priceText}</p>
          <TrialCta />
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-1">
          {SWITCH_AD.included.map((item) => (
            <li key={item} className="flex gap-3">
              <Check className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <Faq items={SWITCH_AD_FAQ} title="Before you switch" />
      <p className="mx-auto max-w-3xl px-4 pb-10 text-center text-xs text-muted-foreground sm:px-6">
        {SWITCH_AD.disclaimer}
      </p>
    </>
  );
}
