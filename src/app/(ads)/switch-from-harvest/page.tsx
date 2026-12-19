import type { Metadata } from "next";
import { Faq } from "@/components/marketing/sections";
import {
  SwitchBenefits,
  SwitchFinalCta,
  SwitchHero,
  SwitchOffer,
  SwitchSteps,
} from "@/components/marketing/switch-ad-sections";
import { SWITCH_AD, SWITCH_AD_FAQ, SWITCH_AD_PATH } from "@/content/switch-ad";
import { marketingMetadata } from "@/lib/seo";

/** noindex: /alternatives/harvest is the page meant for search. */
export const metadata: Metadata = marketingMetadata({
  title: SWITCH_AD.metaTitle,
  description: SWITCH_AD.metaDescription,
  path: SWITCH_AD_PATH,
  noindex: true,
});

export default function SwitchFromHarvestPage() {
  return (
    <>
      <SwitchHero />
      <SwitchSteps />
      <SwitchBenefits />
      <SwitchOffer />
      <Faq items={SWITCH_AD_FAQ} title="Before you switch" />
      <SwitchFinalCta />
      <p className="px-4 pb-10 text-center text-xs text-muted-foreground">{SWITCH_AD.disclaimer}</p>
    </>
  );
}
