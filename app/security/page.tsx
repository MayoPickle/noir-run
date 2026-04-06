import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/reveal";
import { SecurityHeroVisual } from "@/components/security-hero-visual";
import {
  disclosureSteps,
  incidentResponsePhases,
  protectionAreas,
  securityEmail,
  securityFaqItems,
  securityHeroNotes,
  securityPrinciples,
  type SecurityIconName,
} from "@/content/security";
import { contactEmail } from "@/content/site";

const reportSubject = encodeURIComponent("Vulnerability report for Noir Run");
const contactSubject = encodeURIComponent("Security inquiry for Noir Run");
const securityMailto = `mailto:${securityEmail}`;
const reportMailto = `mailto:${securityEmail}?subject=${reportSubject}`;
const contactMailto = `mailto:${securityEmail}?subject=${contactSubject}`;

export const metadata: Metadata = {
  title: "Security",
  description:
    "Learn how Noir Run approaches security, responsible disclosure, incident response, and privacy-related questions.",
  openGraph: {
    title: "Security at Noir Run",
    description:
      "A concise overview of how Noir Run approaches security, responsible disclosure, and operational trust.",
    url: "https://noir.run/security",
  },
};

const navItems = [
  { href: "#principles", label: "Principles" },
  { href: "#systems", label: "Systems" },
  { href: "#responsible-disclosure", label: "Disclosure" },
  { href: "#faq", label: "FAQ" },
];

export default function SecurityPage() {
  return (
    <main className="page-shell security-page">
      <section
        className="section-shell security-hero relative min-h-[100svh] overflow-hidden border-b border-white/0"
        id="top"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(136,215,255,0.1),transparent_24%),radial-gradient(circle_at_86%_18%,rgba(255,255,255,0.08),transparent_22%),linear-gradient(180deg,rgba(5,5,5,0.12),rgba(5,5,5,0.76))]" />

        <header className="absolute inset-x-0 top-0 z-20">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-6 sm:px-10 lg:px-12">
            <Link
              className="text-lg font-medium tracking-[-0.05em] text-[var(--color-bone)]"
              href="/"
            >
              Noir Run
            </Link>

            <nav
              aria-label="Security sections"
              className="hidden items-center gap-7 text-sm text-[var(--color-mist)] lg:flex"
            >
              {navItems.map((item) => (
                <a
                  className="hover:text-[var(--color-bone)]"
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <Link
              className="outline-button hidden rounded-full px-4 py-2 text-sm font-medium text-[var(--color-bone)] sm:inline-flex"
              href="/#contact"
            >
              General contact
            </Link>
          </div>
        </header>

        <div className="relative z-10 flex min-h-[100svh] items-end">
          <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 pb-12 pt-28 sm:px-10 sm:pb-14 sm:pt-32 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:px-12 lg:pb-18 lg:pt-36">
            <div className="space-y-10">
              <div className="space-y-8">
                <Reveal>
                  <div className="eyebrow">Security</div>
                </Reveal>

                <div className="space-y-6">
                  <Reveal delay={0.05}>
                    <h1 className="balanced max-w-5xl text-[clamp(3.8rem,10vw,7rem)] font-semibold leading-[0.84] tracking-[-0.095em] text-[var(--color-bone)]">
                      Security at Noir Run
                    </h1>
                  </Reveal>
                  <Reveal delay={0.1}>
                    <p className="max-w-2xl text-lg leading-8 text-[var(--color-mist)] sm:text-xl">
                      Protecting user data, platform integrity, and responsible
                      disclosure are core priorities at Noir Run. We work to keep
                      access measured, systems observable, and security reporting
                      straightforward when something needs attention.
                    </p>
                  </Reveal>
                </div>

                <Reveal delay={0.15}>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      className="solid-button inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-medium tracking-[0.04em]"
                      href={reportMailto}
                    >
                      Report a vulnerability
                    </a>
                    <a
                      className="outline-button inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-medium tracking-[0.04em] text-[var(--color-bone)]"
                      href={contactMailto}
                    >
                      Contact security
                    </a>
                  </div>
                </Reveal>
              </div>

              <Reveal
                className="grid gap-4 border-t border-[var(--color-border)] pt-5 text-sm text-[var(--color-mist)] sm:grid-cols-3"
                delay={0.2}
              >
                {securityHeroNotes.map((note) => (
                  <p key={note}>{note}</p>
                ))}
              </Reveal>
            </div>

            <Reveal className="relative hidden min-h-[34rem] lg:block" delay={0.12} y={40}>
              <SecurityHeroVisual />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-shell" id="principles">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12 lg:py-28">
          <Reveal className="grid gap-10 border-b border-[var(--color-border)] pb-10 lg:grid-cols-[1.04fr_0.96fr] lg:pb-14">
            <div className="space-y-6">
              <div className="eyebrow">Security principles</div>
              <h2 className="balanced max-w-4xl text-[2.6rem] font-semibold tracking-[-0.08em] text-[var(--color-bone)] sm:text-[4rem] lg:text-[4.8rem]">
                Clear operating principles, not security theater.
              </h2>
            </div>
            <p className="max-w-md self-end text-base leading-8 text-[var(--color-mist)] sm:text-lg">
              Our approach is simple on purpose: reduce unnecessary exposure,
              keep access narrow, watch important systems, and treat credible
              reports with urgency and respect.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-7 md:grid-cols-2 xl:grid-cols-4">
            {securityPrinciples.map((principle, index) => (
              <Reveal
                className="security-principle space-y-4"
                delay={index * 0.06}
                key={principle.title}
              >
                <div className="security-icon-shell">
                  <SecurityIcon icon={principle.icon} />
                </div>
                <h3 className="text-[1.55rem] font-medium tracking-[-0.05em] text-[var(--color-bone)]">
                  {principle.title}
                </h3>
                <p className="text-sm leading-7 text-[var(--color-mist)] sm:text-base">
                  {principle.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell" id="systems">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:px-12 lg:py-28">
          <Reveal className="space-y-8 lg:sticky lg:top-20 lg:self-start">
            <div className="eyebrow">How we protect our systems</div>
            <h2 className="balanced max-w-md text-4xl font-semibold tracking-[-0.07em] text-[var(--color-bone)] sm:text-5xl">
              Practical controls for a living product surface.
            </h2>
            <p className="section-copy max-w-md">
              These are representative practices, not a promise that risk never
              exists. Controls vary by system and evolve as the product,
              infrastructure, and threat profile change.
            </p>
          </Reveal>

          <div>
            {protectionAreas.map((area, index) => (
              <Reveal
                className="security-practice-row"
                delay={index * 0.05}
                key={area.title}
              >
                <div className="security-practice-icon">
                  <SecurityIcon icon={area.icon} />
                </div>
                <div className="grid gap-3 lg:grid-cols-[0.38fr_0.62fr] lg:gap-6">
                  <h3 className="text-[1.45rem] font-medium tracking-[-0.05em] text-[var(--color-bone)] sm:text-[1.7rem]">
                    {area.title}
                  </h3>
                  <p className="text-sm leading-7 text-[var(--color-mist)] sm:text-base">
                    {area.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell" id="responsible-disclosure">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 sm:px-10 lg:grid-cols-[0.84fr_1.16fr] lg:px-12 lg:py-28">
          <Reveal className="space-y-8">
            <div className="eyebrow">Responsible disclosure</div>
            <h2 className="balanced max-w-lg text-4xl font-semibold tracking-[-0.07em] text-[var(--color-bone)] sm:text-5xl">
              If you find a security issue, tell us directly.
            </h2>
            <p className="section-copy max-w-lg">
              We appreciate careful, good-faith research that helps us improve
              the security of Noir Run without putting users or partners at
              unnecessary risk.
            </p>

            <div className="space-y-3 border-t border-[var(--color-border)] pt-5">
              <p className="surface-label">Security contact</p>
              <a
                className="inline-block text-2xl font-medium tracking-[-0.04em] text-[var(--color-bone)] hover:text-[var(--color-accent-strong)]"
                href={securityMailto}
              >
                {securityEmail}
              </a>
              <p className="text-sm leading-7 text-[var(--color-mist)]">
                Include the affected feature, reproduction steps, expected and
                actual behavior, and any supporting material that helps us verify
                the issue quickly and responsibly.
              </p>
            </div>
          </Reveal>

          <Reveal className="security-disclosure-panel p-6 sm:p-8 lg:p-10">
            <div className="grid gap-4 border-b border-[var(--color-border)] pb-5 sm:grid-cols-[1fr_auto] sm:items-end">
              <div className="space-y-2">
                <p className="surface-label">Reporting flow</p>
                <h3 className="text-2xl font-medium tracking-[-0.04em] text-[var(--color-bone)]">
                  Start with a clear email. We will take it from there.
                </h3>
              </div>
              <a
                className="solid-button inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-medium tracking-[0.04em]"
                href={reportMailto}
              >
                Email report
              </a>
            </div>

            <ol className="space-y-4 pt-5">
              {disclosureSteps.map((step, index) => (
                <li className="security-step" key={step.title}>
                  <div className="security-step-index">{index + 1}</div>
                  <div className="space-y-2">
                    <h4 className="text-lg font-medium tracking-[-0.03em] text-[var(--color-bone)]">
                      {step.title}
                    </h4>
                    <p className="text-sm leading-7 text-[var(--color-mist)] sm:text-base">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6 rounded-[1.6rem] border border-[var(--color-border)] bg-white/4 px-5 py-4 text-sm leading-7 text-[var(--color-mist)]">
              Benign, good-faith security research is appreciated. Please avoid
              harming users, degrading availability, or accessing data that is
              not yours while testing.
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-shell">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-24 sm:px-10 lg:grid-cols-2 lg:px-12 lg:py-28">
          <Reveal className="security-brief-panel p-6 sm:p-8 lg:p-10">
            <div className="space-y-6">
              <div className="eyebrow">Incident response</div>
              <h2 className="balanced max-w-lg text-3xl font-semibold tracking-[-0.06em] text-[var(--color-bone)] sm:text-[2.5rem]">
                Investigate, contain, remediate, communicate.
              </h2>
              <p className="text-base leading-8 text-[var(--color-mist)]">
                If we identify a material security issue, we work to understand
                scope, contain active risk, remediate root causes, and communicate
                material updates as appropriate to the situation.
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {incidentResponsePhases.map((phase) => (
                <div className="security-phase-chip" key={phase}>
                  {phase}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="security-brief-panel p-6 sm:p-8 lg:p-10" delay={0.08}>
            <div className="space-y-6">
              <div className="eyebrow">Data and privacy</div>
              <h2 className="balanced max-w-lg text-3xl font-semibold tracking-[-0.06em] text-[var(--color-bone)] sm:text-[2.5rem]">
                Security and privacy are related, but different.
              </h2>
              <p className="text-base leading-8 text-[var(--color-mist)]">
                Security is about protecting systems and data from unauthorized
                access, misuse, or disruption. Privacy is about what data is
                collected, how it is used, and the choices and disclosures around
                that use.
              </p>
              <p className="text-base leading-8 text-[var(--color-mist)]">
                For privacy-specific information, visit our{" "}
                <Link
                  className="text-[var(--color-bone)] underline decoration-[var(--color-border)] underline-offset-4 hover:text-[var(--color-accent-strong)]"
                  href="/privacy"
                >
                  privacy policy
                </Link>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-shell" id="faq">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 sm:px-10 lg:grid-cols-[0.78fr_1.22fr] lg:px-12 lg:py-28">
          <Reveal className="space-y-6 lg:sticky lg:top-20 lg:self-start">
            <div className="eyebrow">FAQ</div>
            <h2 className="balanced max-w-md text-4xl font-semibold tracking-[-0.07em] text-[var(--color-bone)] sm:text-5xl">
              The short version.
            </h2>
            <p className="section-copy max-w-md">
              A few direct answers for users, customers, and security researchers
              who need the essentials quickly.
            </p>
          </Reveal>

          <Reveal className="security-faq-shell p-6 sm:p-8 lg:p-10">
            <div className="space-y-4">
              {securityFaqItems.map((item, index) => (
                <details
                  className="group border-t border-[var(--color-border)] pt-4 first:border-t-0 first:pt-0"
                  key={item.question}
                  open={index === 0}
                >
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left text-lg font-medium tracking-[-0.03em] text-[var(--color-bone)]">
                    <span>{item.question}</span>
                    <span className="mt-1 text-sm text-[var(--color-accent)] transition-transform duration-200 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="pt-4 text-sm leading-7 text-[var(--color-mist)] sm:text-base">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-shell">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12 lg:py-24">
          <Reveal className="security-footer-cta px-6 py-10 sm:px-8 sm:py-12 lg:px-12">
            <div className="mx-auto max-w-3xl space-y-6 text-center">
              <div className="security-kicker">Security contact</div>
              <h2 className="balanced text-[2.3rem] font-semibold tracking-[-0.07em] text-[var(--color-bone)] sm:text-[3.4rem]">
                If you believe you&apos;ve found a security issue, we want to hear
                from you.
              </h2>
              <p className="mx-auto max-w-2xl text-base leading-8 text-[var(--color-mist)] sm:text-lg">
                A clear report helps us investigate faster and improve the
                platform with less friction for everyone who depends on it.
              </p>

              <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
                <a
                  className="solid-button inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-medium tracking-[0.04em]"
                  href={securityMailto}
                >
                  Email security
                </a>
                <Link
                  className="outline-button inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-medium tracking-[0.04em] text-[var(--color-bone)]"
                  href="/#contact"
                >
                  General contact
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-8 text-sm text-[var(--color-mist)] sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <p>Noir Run</p>
        <p>
          Security contact:{" "}
          <a
            className="text-[var(--color-bone)] hover:text-[var(--color-accent-strong)]"
            href={securityMailto}
          >
            {securityEmail}
          </a>
        </p>
        <p>
          General contact:{" "}
          <a
            className="text-[var(--color-bone)] hover:text-[var(--color-accent-strong)]"
            href={`mailto:${contactEmail}`}
          >
            {contactEmail}
          </a>
        </p>
      </footer>
    </main>
  );
}

function SecurityIcon({ icon }: { icon: SecurityIconName }) {
  switch (icon) {
    case "shield":
      return (
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            d="M12 3l7 3v5c0 4.5-2.7 8.2-7 10-4.3-1.8-7-5.5-7-10V6l7-3Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
          />
          <path
            d="m9.3 12.2 1.8 1.8 3.8-4"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "key":
      return (
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            d="M14.5 9.5a4.5 4.5 0 1 0-8.6 1.8A4.5 4.5 0 0 0 9.5 14.5c1 0 2-.3 2.8-1l5.2 5.2h1.5v-1.5h1.5v-1.5H22V14l-5.2-5.2c.4-.8.7-1.7.7-2.7Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "pulse":
      return (
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            d="M3 12h4l2.4-4.5L14 18l2.6-6H21"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "message":
      return (
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            d="M5 6.5h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9l-4 3v-3H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "lock":
      return (
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
        >
          <rect
            height="8"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.6"
            width="12"
            x="6"
            y="11"
          />
          <path
            d="M9 11V8a3 3 0 0 1 6 0v3"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "layers":
      return (
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            d="m12 4 8 4-8 4-8-4 8-4Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
          />
          <path
            d="m4 12 8 4 8-4"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
          />
          <path
            d="m4 16 8 4 8-4"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "terminal":
      return (
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            d="m7 8 3 3-3 3"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
          />
          <path
            d="M13 16h4"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.6"
          />
          <rect
            height="14"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.6"
            width="18"
            x="3"
            y="5"
          />
        </svg>
      );
    case "stack":
      return (
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            d="M5 7.5 12 4l7 3.5-7 3.5-7-3.5Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
          />
          <path
            d="m5 12 7 3.5 7-3.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
          />
          <path
            d="m5 16.5 7 3.5 7-3.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "search":
      return (
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            cx="11"
            cy="11"
            r="6"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="m19 19-3.5-3.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "spark":
      return (
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
          />
        </svg>
      );
  }
}
