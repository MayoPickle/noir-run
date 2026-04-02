import { ContactForm } from "@/components/contact-form";
import { HeroCanvas } from "@/components/hero-canvas";
import { HeroLockup } from "@/components/hero-lockup";
import { KineticBand } from "@/components/kinetic-band";
import { Reveal } from "@/components/reveal";
import {
  capabilities,
  capabilityIntro,
  caseStudies,
  contactEmail,
  faqItems,
  heroContent,
  navItems,
  principles,
  processSteps,
  proofPoints,
  whyHeadline,
} from "@/content/site";

const bandItems = [
  "agentic workflows",
  "internal products",
  "rapid launch builds",
  "live shipping loop",
  "ideas, shipped",
];

export default function Home() {
  return (
    <main className="page-shell">
      <HeroSection />
      <KineticBand items={bandItems} />

      <section className="section-shell" id="capabilities">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 sm:px-10 lg:grid-cols-[0.78fr_1.22fr] lg:px-12 lg:py-28">
          <Reveal className="space-y-6 lg:sticky lg:top-20 lg:self-start">
            <div className="eyebrow">Capabilities</div>
            <h2 className="balanced max-w-md text-4xl font-semibold tracking-[-0.07em] text-[var(--color-bone)] sm:text-5xl">
              Built for teams that need momentum, not more ceremony.
            </h2>
            <p className="section-copy max-w-md">{capabilityIntro}</p>
          </Reveal>

          <div className="space-y-3 sm:space-y-4">
            {capabilities.map((capability, index) => (
              <Reveal
                className="feature-lane group grid gap-5 rounded-[1.75rem] px-1 py-5 sm:grid-cols-[6rem_1fr_16rem] sm:px-4 sm:py-6"
                delay={index * 0.06}
                key={capability.title}
              >
                <div className="flex items-center justify-between sm:block">
                  <span className="text-sm tracking-[0.28em] text-[var(--color-accent)]">
                    {capability.index}
                  </span>
                </div>
                <div className="space-y-4">
                  <h3 className="balanced max-w-2xl text-2xl font-medium tracking-[-0.05em] text-[var(--color-bone)] sm:text-[2rem]">
                    {capability.title}
                  </h3>
                  <p className="max-w-2xl text-base leading-8 text-[var(--color-bone)]/88 sm:text-lg">
                    {capability.summary}
                  </p>
                </div>
                <p className="max-w-sm text-sm leading-7 text-[var(--color-mist)] sm:pt-1">
                  {capability.details}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell" id="why">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12 lg:py-28">
          <Reveal className="grid gap-10 border-y border-[var(--color-border)] py-10 lg:grid-cols-[1.22fr_0.78fr] lg:py-14">
            <div className="space-y-6">
              <div className="eyebrow">Why noir.run</div>
              <h2 className="balanced max-w-4xl text-[2.8rem] font-semibold tracking-[-0.08em] text-[var(--color-bone)] sm:text-[4.2rem] lg:text-[5rem]">
                {whyHeadline}
              </h2>
            </div>
            <p className="max-w-md self-end text-base leading-8 text-[var(--color-mist)] sm:text-lg">
              The speed comes from keeping decisions inside the build. Scope,
              design, implementation, and iteration move as one system instead
              of waiting on each other.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {principles.map((principle, index) => (
              <Reveal
                className="space-y-3 border-t border-[var(--color-border)] pt-5"
                delay={index * 0.07}
                key={principle.title}
              >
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

      <section className="section-shell" id="process">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 sm:px-10 lg:grid-cols-[0.78fr_1.22fr] lg:px-12 lg:py-28">
          <Reveal className="space-y-8 lg:sticky lg:top-20 lg:self-start">
            <div className="eyebrow">Process</div>
            <h2 className="balanced max-w-md text-4xl font-semibold tracking-[-0.07em] text-[var(--color-bone)] sm:text-5xl">
              Frame. Build. Run.
            </h2>
            <p className="section-copy max-w-md">
              A short, visible loop with enough structure to move fast and
              enough rigor to keep the product sharp.
            </p>
          </Reveal>

          <div className="space-y-5">
            {processSteps.map((step, index) => (
              <Reveal
                className="process-panel p-6 sm:p-8"
                delay={index * 0.06}
                key={step.id}
              >
                <div className="relative z-[1] space-y-8">
                  <div className="flex flex-col gap-4 border-b border-[var(--color-border)] pb-5 sm:flex-row sm:items-end sm:justify-between">
                    <div className="space-y-3">
                      <p className="surface-label text-[0.76rem]">{step.label}</p>
                      <h3 className="balanced max-w-2xl text-3xl font-medium tracking-[-0.05em] text-[var(--color-bone)] sm:text-[2.4rem]">
                        {step.title}
                      </h3>
                    </div>
                    <span className="text-sm tracking-[0.22em] text-[var(--color-accent)]">
                      {step.timing}
                    </span>
                  </div>

                  <div className="grid gap-6 lg:grid-cols-2">
                    <p className="text-base leading-8 text-[var(--color-bone)]/88">
                      {step.body}
                    </p>
                    <p className="text-sm leading-7 text-[var(--color-mist)] sm:text-base">
                      {step.outcome}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell" id="proof">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 sm:px-10 lg:grid-cols-[1.04fr_0.96fr] lg:px-12 lg:py-28">
          <div className="space-y-10">
            <Reveal className="space-y-5">
              <div className="eyebrow">Proof without theater</div>
              <h2 className="balanced max-w-2xl text-4xl font-semibold tracking-[-0.07em] text-[var(--color-bone)] sm:text-5xl">
                Real momentum has a feel to it.
              </h2>
            </Reveal>

            <div className="grid gap-7 sm:grid-cols-2">
              {proofPoints.map((item, index) => (
                <Reveal
                  className="space-y-3 border-t border-[var(--color-border)] pt-5"
                  delay={index * 0.05}
                  key={item.title}
                >
                  <h3 className="text-[1.35rem] font-medium tracking-[-0.04em] text-[var(--color-bone)]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-7 text-[var(--color-mist)] sm:text-base">
                    {item.body}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="rounded-[2rem] border border-[var(--color-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.015))] p-6 sm:p-8 lg:p-10">
            <div className="space-y-3 border-b border-[var(--color-border)] pb-5">
              <p className="surface-label">Common questions</p>
              <h3 className="text-2xl font-medium tracking-[-0.04em] text-[var(--color-bone)]">
                The short version.
              </h3>
            </div>
            <div className="space-y-4 pt-5">
              {faqItems.map((item, index) => (
                <details
                  className="group border-t border-[var(--color-border)] pt-4"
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

      <section className="section-shell" id="cases">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 sm:px-10 lg:grid-cols-[0.78fr_1.22fr] lg:px-12 lg:py-28">
          <Reveal className="space-y-6 lg:sticky lg:top-20 lg:self-start">
            <div className="eyebrow">Selected builds</div>
            <h2 className="balanced max-w-md text-4xl font-semibold tracking-[-0.07em] text-[var(--color-bone)] sm:text-5xl">
              Products built for real workflows, not just a demo pass.
            </h2>
            <p className="section-copy max-w-md">
              A few shipped examples of the kind of systems noir.run can frame,
              build, and deliver.
            </p>
          </Reveal>

          <div className="space-y-5">
            {caseStudies.map((item, index) => (
              <Reveal
                className="case-panel p-6 sm:p-8"
                delay={index * 0.06}
                key={item.name}
              >
                <div className="relative z-[1] space-y-8">
                  <div className="flex flex-col gap-4 border-b border-[var(--color-border)] pb-5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-3">
                      <p className="surface-label text-[0.76rem]">{item.category}</p>
                      <h3 className="text-3xl font-medium tracking-[-0.06em] text-[var(--color-bone)] sm:text-[2.4rem]">
                        {item.name}
                      </h3>
                    </div>
                    {item.href ? (
                      <a
                        className="outline-button inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium tracking-[0.08em] text-[var(--color-bone)] hover:text-[var(--color-accent-strong)]"
                        href={item.href}
                        rel="noreferrer"
                        target="_blank"
                      >
                        Visit
                      </a>
                    ) : (
                      <div className="status-pill">private build</div>
                    )}
                  </div>

                  <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                    <div className="space-y-4">
                      <p className="text-base leading-8 text-[var(--color-bone)]/88 sm:text-lg">
                        {item.summary}
                      </p>
                      <p className="text-sm leading-7 text-[var(--color-mist)] sm:text-base">
                        {item.details}
                      </p>
                    </div>

                    <div className="space-y-3 border-t border-[var(--color-border)] pt-4 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0">
                      <p className="surface-label text-[0.72rem]">Core signals</p>
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span className="case-tag" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell" id="contact">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 sm:px-10 lg:grid-cols-[0.82fr_1.18fr] lg:px-12 lg:py-28">
          <Reveal className="space-y-8">
            <div className="eyebrow">Contact</div>
            <h2 className="balanced max-w-lg text-4xl font-semibold tracking-[-0.07em] text-[var(--color-bone)] sm:text-5xl">
              If something important needs to run soon, let&apos;s talk.
            </h2>
            <p className="section-copy max-w-lg">
              Share the situation, the timeline, and what needs to become real.
              We will tell you quickly whether noir.run is the right fit.
            </p>
            <div className="space-y-3 border-t border-[var(--color-border)] pt-5">
              <p className="surface-label">Direct line</p>
              <a
                className="inline-block text-2xl font-medium tracking-[-0.04em] text-[var(--color-bone)] hover:text-[var(--color-accent-strong)]"
                href={`mailto:${contactEmail}`}
              >
                {contactEmail}
              </a>
              <p className="text-sm leading-7 text-[var(--color-mist)]">
                Best for early conversations, launch requests, and projects where
                clarity and speed matter more than process theater.
              </p>
            </div>
          </Reveal>

          <Reveal className="rounded-[2rem] border border-[var(--color-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.015))] p-6 sm:p-8 lg:p-10">
            <div className="mb-8 grid gap-4 border-b border-[var(--color-border)] pb-5 sm:grid-cols-[1fr_auto] sm:items-end">
              <div className="space-y-2">
                <p className="surface-label">Start the conversation</p>
                <h3 className="text-2xl font-medium tracking-[-0.04em] text-[var(--color-bone)]">
                  Tell us what needs to ship.
                </h3>
              </div>
              <p className="max-w-xs text-sm leading-7 text-[var(--color-mist)]">
                Short brief, no deck required.
              </p>
            </div>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-8 text-sm text-[var(--color-mist)] sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <p>noir.run</p>
        <p>AI systems, internal tools, and sharp launches built to move.</p>
      </footer>
    </main>
  );
}

function HeroSection() {
  return (
    <section className="section-shell relative min-h-[100svh] overflow-hidden border-b border-white/0">
      <HeroCanvas />

      <div className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-6 sm:px-10 lg:px-12">
          <a
            className="text-lg font-medium tracking-[-0.05em] text-[var(--color-bone)]"
            href="#top"
            id="top"
          >
            noir.run
          </a>
          <nav className="hidden items-center gap-7 text-sm text-[var(--color-mist)] lg:flex">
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
          <a
            className="outline-button hidden rounded-full px-4 py-2 text-sm font-medium text-[var(--color-bone)] sm:inline-flex"
            href="#contact"
          >
            Talk to us
          </a>
        </div>
      </div>

      <div className="relative z-10 flex min-h-[100svh] items-end">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 pb-12 pt-28 sm:px-10 sm:pb-14 sm:pt-32 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16 lg:px-12 lg:pb-18 lg:pt-36">
          <HeroLockup
            eyebrow={heroContent.eyebrow}
            notes={heroContent.notes}
            primaryCta={heroContent.primaryCta}
            secondaryCta={heroContent.secondaryCta}
            summary={heroContent.summary}
            title={heroContent.title}
          />

          <Reveal
            className="relative hidden min-h-[33rem] lg:block"
            delay={0.15}
            y={40}
          >
            <div className="hero-tech-shell">
              <div className="hero-tech-grid" />
              <div className="hero-tech-glow" />
              <div className="hero-tech-word">run/01</div>

              <div className="hero-tech-header">
                <div className="space-y-2">
                  <p className="hero-side-kicker">live shipping system</p>
                  <p className="hero-side-copy max-w-[15rem]">
                    A tighter loop for product scope, build, and release.
                  </p>
                </div>
                <div className="status-pill">active</div>
              </div>

              <div className="hero-tech-stat-block">
                <div className="hero-tech-stat-row">
                  <span>scope latency</span>
                  <span>02-05d</span>
                </div>
                <div className="hero-tech-stat-row">
                  <span>build mode</span>
                  <span>full-stack</span>
                </div>
                <div className="hero-tech-stat-row">
                  <span>release type</span>
                  <span>working software</span>
                </div>
              </div>

              <div className="hero-tech-footer">
                <div className="hero-tech-node">
                  <span className="hero-tech-node-index">01</span>
                  <span>frame</span>
                </div>
                <div className="hero-tech-node">
                  <span className="hero-tech-node-index">02</span>
                  <span>build</span>
                </div>
                <div className="hero-tech-node">
                  <span className="hero-tech-node-index">03</span>
                  <span>run</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
