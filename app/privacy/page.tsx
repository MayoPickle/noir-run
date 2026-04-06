import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/reveal";
import { contactEmail } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "Placeholder privacy policy route for Noir Run while the full privacy policy is being prepared.",
  openGraph: {
    title: "Privacy at Noir Run",
    description:
      "Placeholder privacy policy route for Noir Run while the full policy is being prepared.",
    url: "https://noir.run/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <main className="page-shell security-page">
      <section className="section-shell relative min-h-[100svh] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_18%,rgba(136,215,255,0.08),transparent_22%),radial-gradient(circle_at_80%_12%,rgba(255,255,255,0.08),transparent_18%),linear-gradient(180deg,rgba(5,5,5,0.14),rgba(5,5,5,0.8))]" />

        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-5xl flex-col px-6 py-8 sm:px-10 lg:px-12">
          <header className="flex items-center justify-between gap-6 py-4">
            <Link
              className="text-lg font-medium tracking-[-0.05em] text-[var(--color-bone)]"
              href="/"
            >
              Noir Run
            </Link>
            <Link
              className="outline-button inline-flex rounded-full px-4 py-2 text-sm font-medium text-[var(--color-bone)]"
              href="/security"
            >
              Security page
            </Link>
          </header>

          <div className="flex flex-1 items-center py-10">
            <Reveal className="security-footer-cta w-full px-6 py-10 sm:px-8 sm:py-12 lg:px-12">
              <div className="mx-auto max-w-3xl space-y-6">
                <div className="eyebrow">Privacy</div>
                <h1 className="balanced max-w-3xl text-[clamp(3rem,8vw,5.4rem)] font-semibold leading-[0.86] tracking-[-0.08em] text-[var(--color-bone)]">
                  Privacy policy placeholder
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-[var(--color-mist)] sm:text-xl">
                  This route is in place so security and trust references point to
                  a real destination while the full privacy policy is being
                  finalized for publication.
                </p>
                <p className="max-w-2xl text-base leading-8 text-[var(--color-mist)]">
                  For privacy-related questions in the meantime, contact{" "}
                  <a
                    className="text-[var(--color-bone)] underline decoration-[var(--color-border)] underline-offset-4 hover:text-[var(--color-accent-strong)]"
                    href={`mailto:${contactEmail}`}
                  >
                    {contactEmail}
                  </a>
                  .
                </p>
                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <Link
                    className="solid-button inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-medium tracking-[0.04em]"
                    href="/security"
                  >
                    View security page
                  </Link>
                  <Link
                    className="outline-button inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-medium tracking-[0.04em] text-[var(--color-bone)]"
                    href="/"
                  >
                    Back to home
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
