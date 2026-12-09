// app/contact/page.tsx
import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HelpCircle, Layers, Mail } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Badge, Card, GradientText, Reveal } from "@/components/ui";
import { accentStyles } from "@/lib/accents";
import type { Accent } from "@/lib/accents";
import { CONTACT_EMAIL } from "@/lib/contact";
import ContactFormPanel from "./ContactFormPanel";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch to discuss how we can help optimize your Notion workspace.",
};

const solutionLinks = [
  { href: "/solutions/templates", label: "Templates" },
  { href: "/solutions/audits", label: "Audits" },
  { href: "/solutions/automation", label: "Automation" },
];

const linkClasses =
  "inline-flex items-center gap-1 rounded text-sm font-medium text-brand hover:underline " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus";

function MethodCard({
  accent,
  icon: Icon,
  title,
  children,
}: {
  accent: Accent;
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
}) {
  const styles = accentStyles[accent];
  return (
    <Card accent={accent} spotlight className="flex gap-4 p-5 md:p-6">
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${styles.softBg} ${styles.border}`}
      >
        <Icon className={`h-5 w-5 ${styles.text}`} aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <h3 className="text-lg font-semibold tracking-tight text-ink">{title}</h3>
        {children}
      </div>
    </Card>
  );
}

/** Same footprint as the form card so the layout does not jump when the form hydrates. */
function FormFallback() {
  return (
    <div
      aria-hidden="true"
      className="glass min-h-[34rem] rounded-2xl p-5 sm:p-6 md:min-h-[32rem] md:p-8"
    >
      <div className="h-[3.5rem] rounded-xl bg-surface-raised/50" />
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div className="h-14 rounded-xl bg-surface-raised/40" />
        <div className="h-14 rounded-xl bg-surface-raised/40" />
      </div>
      <div className="mt-5 h-36 rounded-xl bg-surface-raised/40" />
      <div className="mt-6 h-13 w-44 rounded-full bg-surface-raised/50" />
    </div>
  );
}

export default function ContactPage() {
  return (
    <main>
      <PageHero
        labelledBy="contact-title"
        fade="h-40"
        className="max-w-5xl pb-12 text-center md:pb-16 lg:px-8"
      >
        <Badge>Contact</Badge>
        <h1
          id="contact-title"
          className="mt-7 text-balance text-[clamp(2.6rem,7vw,5rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-ink"
        >
          Let&apos;s work <GradientText serif>together</GradientText>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-muted md:text-xl">
          Get in touch to discuss how we can help optimize your Notion workspace
        </p>
      </PageHero>

      <section className="relative mx-auto max-w-7xl px-6 pb-24 md:pb-32 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          {/* Pitch and contact methods */}
          <Reveal className="space-y-6 lg:sticky lg:top-28">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-brand">
                Start a conversation
              </p>
              <h2 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-tight text-ink md:text-4xl">
                Tell us what you&apos;re building
              </h2>
              <p className="mt-4 text-pretty text-lg leading-relaxed text-ink-muted">
                Share your project or questions, whether it&apos;s a general inquiry, an audit
                request or a custom template. Pick the option that fits and we&apos;ll take it from
                there.
              </p>
            </div>

            <div className="space-y-4">
              <MethodCard accent="templates" icon={Mail} title="Email Us">
                <p className="mt-1 text-ink-muted">
                  Send us an email and we&apos;ll get back to you within 24 hours.
                </p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className={`${linkClasses} mt-3 max-w-full`}
                >
                  {/* Sized to fit on one line at 375px; if it ever cannot,
                      it breaks only at the "@" rather than mid-word. */}
                  <span className="min-w-0 text-[13px] sm:text-sm">
                    {CONTACT_EMAIL.split("@")[0]}
                    <wbr />@{CONTACT_EMAIL.split("@")[1]}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </MethodCard>

              <MethodCard accent="audits" icon={HelpCircle} title="Quick Help">
                <p className="mt-1 text-ink-muted">
                  Browse our FAQ for instant answers to common questions.
                </p>
                <Link href="/faq" className={`${linkClasses} mt-3`}>
                  Visit FAQ
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </MethodCard>

              <MethodCard accent="automation" icon={Layers} title="Explore Solutions">
                <p className="mt-1 text-ink-muted">
                  See what we offer before you get in touch.
                </p>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                  {solutionLinks.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={linkClasses}>
                        {link.label}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </MethodCard>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.08}>
            <Suspense fallback={<FormFallback />}>
              <ContactFormPanel />
            </Suspense>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
