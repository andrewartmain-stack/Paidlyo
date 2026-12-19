import Image from "next/image";
import { Check, CircleCheck, FileSpreadsheet, Mail, ShieldCheck } from "lucide-react";
import { HeroVideo } from "@/components/marketing/hero-video";
import { EmailPill } from "@/components/marketing/hero-signup";
import { AUTHOR } from "@/content/author";
import { HERO } from "@/content/landing";
import { formatPlanPrice, PLAN } from "@/content/pricing";
import { SWITCH_AD } from "@/content/switch-ad";
import { cn } from "@/lib/utils";

/* Sections of the ad landing page /switch-from-harvest. Server components; copy lives in
   src/content/switch-ad.ts. Every call to action leads to /signup, so it's easy to measure. */

/** Diagonal lime stripes behind product visuals, as on the home page. */
const STAGE =
  "bg-primary/15 bg-[repeating-linear-gradient(135deg,transparent_0_12px,color-mix(in_oklab,var(--primary)_40%,transparent)_12px_14px)]";

function TrialForm({ id, className }: { id: string; className?: string }) {
  return (
    <div className={cn("flex w-full max-w-lg flex-col gap-3", className)}>
      <EmailPill id={id} label={SWITCH_AD.cta} />
      <p className="flex items-center justify-center gap-1.5 text-sm">
        <ShieldCheck className="size-4 shrink-0" aria-hidden />
        {SWITCH_AD.cardNotice}
      </p>
    </div>
  );
}

export function SwitchHero() {
  const { eyebrow, title, description } = SWITCH_AD.hero;
  return (
    <section aria-labelledby="switch-title" className="bg-cream">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 pt-10 pb-20 sm:px-6 sm:pt-14 sm:pb-28">
        <div className="flex w-full flex-col items-center gap-5 text-center">
          <p className="rounded-full bg-primary/40 px-3.5 py-1 text-sm font-medium">{eyebrow}</p>
          <h1 id="switch-title" className="mk-h1 max-w-4xl text-balance">
            {title}
          </h1>
          <p className="mk-lead max-w-2xl text-balance text-muted-foreground">{description}</p>
          <TrialForm id="hero-email" />
        </div>
        <div className={cn("w-full max-w-[1100px] rounded-3xl p-3 shadow-[0_30px_70px_-40px_rgb(14_15_12/0.45)] sm:p-6 lg:p-8", STAGE)}>
          <HeroVideo label={HERO.videoLabel} />
        </div>
      </div>
    </section>
  );
}

/** Sample of the real import preview (features/import/components/harvest-import.tsx). Decorative. */
function ImportPreviewMock() {
  const counts = [
    ["Clients", "8 new"],
    ["Projects", "21 new"],
    ["Tasks", "12 new"],
  ];
  return (
    <div aria-hidden className="w-full rounded-2xl bg-card p-5 text-foreground shadow-[0_24px_60px_-30px_rgb(14_15_12/0.5)] select-none sm:p-7">
      <div className="flex items-center gap-3 rounded-xl border border-dashed bg-muted/50 p-3 text-sm">
        <FileSpreadsheet className="size-8 shrink-0 rounded-lg bg-accent p-1.5 text-brand" />
        <span className="min-w-0 flex-1 truncate font-medium">harvest_detailed_time.csv</span>
        <CircleCheck className="size-5 shrink-0 text-brand" />
      </div>
      <p className="mt-6 font-heading text-xl font-medium">Review and import</p>
      <p className="mt-1 text-sm text-muted-foreground">1,284 time entries will be imported.</p>
      <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
        {counts.map(([label, value]) => (
          <div key={label} className="rounded-xl bg-accent px-3 py-3 sm:px-4">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="mt-0.5 font-heading text-lg font-semibold sm:text-xl">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-col divide-y rounded-xl border text-sm">
        {["Brand refresh · Acme Co.", "Website redesign · Brightline", "Q4 retainer · Halden & Co."].map((project) => (
          <div key={project} className="flex items-center gap-2 px-4 py-2.5">
            <Check className="size-4 shrink-0 text-brand" />
            <span className="truncate">{project}</span>
          </div>
        ))}
      </div>
      <span className="mt-5 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground">
        Import 1,284 time entries
      </span>
    </div>
  );
}

export function SwitchSteps() {
  const { title, description, steps } = SWITCH_AD.move;
  return (
    <section aria-labelledby="move-title" className="bg-background px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 rounded-3xl bg-brand px-5 py-12 text-white sm:px-12 sm:py-16 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="flex flex-col gap-9">
          <div className="flex flex-col gap-4">
            <h2 id="move-title" className="mk-h2 text-balance text-white">
              {title}
            </h2>
            <p className="mk-lead text-white/80">{description}</p>
          </div>
          <ol className="flex flex-col gap-6">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span
                  aria-hidden
                  className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary font-heading font-semibold text-primary-foreground"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-medium text-white">{step.title}</h3>
                  <p className="mt-1 text-white/80">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <ImportPreviewMock />
      </div>
    </section>
  );
}

export function SwitchBenefits() {
  return (
    <section aria-labelledby="benefits-title" className="bg-background pb-20 sm:pb-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-4 sm:gap-24 sm:px-6">
        <h2 id="benefits-title" className="mk-h2 mx-auto max-w-3xl text-center text-balance">
          {SWITCH_AD.benefits.title}
        </h2>
        {SWITCH_AD.benefits.items.map((item, i) => (
          <article
            key={item.title}
            className={cn("grid items-center gap-8 lg:gap-14", i % 2 === 1 ? "lg:grid-cols-[7fr_5fr]" : "lg:grid-cols-[5fr_7fr]")}
          >
            <div className={cn("flex flex-col gap-5", i % 2 === 1 && "lg:order-2")}>
              <h3 className="font-heading text-3xl leading-tight font-medium tracking-tight text-balance">{item.title}</h3>
              <p className="mk-lead text-muted-foreground">{item.text}</p>
              <ul className="flex flex-col gap-3">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <CircleCheck className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className={cn("rounded-3xl p-3 sm:p-5", STAGE, i % 2 === 1 && "lg:order-1")}>
              {/* The screenshots include their own browser bar. */}
              <Image
                {...item.image}
                alt={item.image.alt}
                quality={90}
                sizes="(min-width: 1024px) 640px, 100vw"
                className="h-auto w-full rounded-xl border shadow-[0_24px_60px_-30px_rgb(14_15_12/0.35)]"
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function SwitchOffer() {
  const { title, description, included, promiseTitle, promiseText, timeline } = SWITCH_AD.offer;
  return (
    <section aria-labelledby="offer-title" className="bg-cream px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div className="mx-auto flex max-w-2xl flex-col gap-4 text-center">
          <h2 id="offer-title" className="mk-h2 text-balance">
            {title}
          </h2>
          <p className="mk-lead text-balance text-muted-foreground">{description}</p>
        </div>
        <div className="grid overflow-hidden rounded-3xl bg-card shadow-[0_30px_70px_-45px_rgb(14_15_12/0.45)] lg:grid-cols-2">
          <div className="flex flex-col gap-7 p-6 sm:p-10">
            <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-heading text-6xl font-medium tracking-tight tabular-nums sm:text-7xl">
                {formatPlanPrice(PLAN.monthlyCents)}
              </span>
              <span className="text-muted-foreground">
                per person a month, or {formatPlanPrice(PLAN.yearlyCents)} a year
              </span>
            </p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {included.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <Check className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <TrialForm id="offer-email" className="mt-auto" />
          </div>
          <div className="flex flex-col gap-7 bg-primary p-6 text-primary-foreground sm:p-10">
            <div className="flex flex-col gap-3">
              <ShieldCheck className="size-10" strokeWidth={1.5} aria-hidden />
              <h3 className="font-heading text-3xl font-medium tracking-tight sm:text-4xl">{promiseTitle}</h3>
              <p className="mk-lead">{promiseText}</p>
            </div>
            <ol className="flex flex-col">
              {timeline.map((item, i) => (
                <li key={item.when} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < timeline.length - 1 && (
                    <span aria-hidden className="absolute top-5 bottom-0 left-[7px] w-0.5 bg-primary-foreground/25" />
                  )}
                  <span aria-hidden className="mt-1 size-4 shrink-0 rounded-full border-4 border-primary-foreground bg-primary" />
                  <div>
                    <p className="font-semibold">{item.when}</p>
                    <p className="mt-0.5">{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <SwitchContact />
      </div>
    </section>
  );
}

function SwitchContact() {
  const { title, text, email } = SWITCH_AD.contact;
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
      <Image
        src={AUTHOR.avatar.src}
        alt={`${AUTHOR.name}, ${AUTHOR.role}`}
        width={AUTHOR.avatar.width}
        height={AUTHOR.avatar.height}
        sizes="80px"
        className="size-20 shrink-0 rounded-full object-cover"
      />
      <div className="flex flex-col gap-1.5">
        <h3 className="text-xl font-medium">{title}</h3>
        <p className="text-muted-foreground">{text}</p>
        <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm sm:justify-start">
          <span>
            {AUTHOR.name}, {AUTHOR.role}
          </span>
          <a href={`mailto:${email}`} className="inline-flex items-center gap-1.5 font-medium text-brand underline underline-offset-4">
            <Mail className="size-4" aria-hidden />
            {email}
          </a>
        </p>
      </div>
    </div>
  );
}

export function SwitchFinalCta() {
  const { title, description } = SWITCH_AD.final;
  return (
    <section aria-labelledby="final-title" className="bg-background px-4 pb-12 sm:px-6">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 rounded-[2rem] bg-primary px-5 py-14 text-center text-primary-foreground sm:px-12 sm:py-20">
        <h2 id="final-title" className="mk-h2 max-w-3xl text-balance">
          {title}
        </h2>
        <p className="mk-lead">{description}</p>
        <TrialForm id="final-email" className="[&_button]:bg-foreground [&_button]:text-background [&_button]:hover:bg-foreground/90" />
      </div>
    </section>
  );
}
