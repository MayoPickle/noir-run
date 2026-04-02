import { ContactForm } from "@/components/contact-form";
import { HeroCanvas } from "@/components/hero-canvas";
import { Reveal } from "@/components/reveal";
import {
  capabilities,
  capabilityIntro,
  contactEmail,
  faqItems,
  heroContent,
  navItems,
  principles,
  processSteps,
  proofPoints,
  whyHeadline,
} from "@/content/site";

export default function Home() {
  return (
    <main className="page-shell">
      <HeroSection />

      <section className="section-shell" id="capabilities">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 sm:px-10 lg:grid-cols-[0.76fr_1.24fr] lg:px-12 lg:py-28">
          <Reveal className="space-y-7 lg:sticky lg:top-20 lg:self-start">
            <div className="eyebrow">What we own</div>
            <h2 className="balanced max-w-md text-4xl font-semibold tracking-[-0.07em] text-[var(--color-bone)] sm:text-5xl">
              The product stack, not just the pretty layer.
            </h2>
            <p className="section-copy max-w-md">{capabilityIntro}</p>
          </Reveal>

          <div className="space-y-12">
            {capabilities.map((capability, index) => (
              <Reveal
                className="grid gap-6 border-t border-[var(--color-border)] pt-6 sm:grid-cols-[7rem_1fr]"
                delay={index * 0.06}
                key={capability.title}
              >
                <div className="space-y-2">
                  <p className="text-sm tracking-[0.28em] text-[var(--color-accent)]">
                    {capability.index}
                  </p>
                  <p className="surface-label text-[0.72rem]">{capability.kicker}</p>
                </div>
                <div className="space-y-4">
                  <h3 className="balanced max-w-3xl text-2xl font-medium tracking-[-0.05em] text-[var(--color-bone)] sm:text-[2rem]">
                    {capability.title}
                  </h3>
                  <p className="max-w-3xl text-base leading-8 text-[var(--color-bone)]/88 sm:text-lg">
                    {capability.summary}
                  </p>
                  <p className="max-w-2xl text-sm leading-7 text-[var(--color-mist)] sm:text-base">
                    {capability.details}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell" id="why">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12 lg:py-28">
          <Reveal className="grid gap-10 border-y border-[var(--color-border)] py-10 lg:grid-cols-[1.25fr_0.75fr] lg:py-14">
            <div className="space-y-6">
              <div className="eyebrow">Delivery model</div>
              <h2 className="balanced max-w-4xl text-[2.8rem] font-semibold tracking-[-0.08em] text-[var(--color-bone)] sm:text-[4.2rem] lg:text-[5rem]">
                {whyHeadline}
              </h2>
            </div>
            <p className="max-w-md self-end text-base leading-8 text-[var(--color-mist)] sm:text-lg">
              noir.run compresses the chain. The people shaping the scope are in
              the build. The people building the product understand the
              delivery. That is where the speed comes from.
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
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:px-12 lg:py-28">
          <Reveal className="space-y-8 lg:sticky lg:top-20 lg:self-start">
            <div className="eyebrow">Execution flow</div>
            <h2 className="balanced max-w-md text-4xl font-semibold tracking-[-0.07em] text-[var(--color-bone)] sm:text-5xl">
              Define. Shape. Build. Deliver.
            </h2>
            <p className="section-copy max-w-md">
              The flow is designed to take a rough idea all the way to a
              finished product without losing momentum in between.
            </p>
          </Reveal>

          <div className="space-y-12">
            {processSteps.map((step, index) => (
              <Reveal
                className="grid gap-6 border-t border-[var(--color-border)] pt-6 sm:grid-cols-[7rem_1fr]"
                delay={index * 0.05}
                key={step.id}
              >
                <div className="space-y-2">
                  <p className="surface-label text-[0.72rem]">{step.label}</p>
                  <p className="text-sm tracking-[0.24em] text-[var(--color-accent)]">
                    {step.timing}
                  </p>
                </div>
                <div className="space-y-5">
                  <h3 className="balanced max-w-3xl text-2xl font-medium tracking-[-0.05em] text-[var(--color-bone)] sm:text-[2rem]">
                    {step.title}
                  </h3>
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
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 sm:px-10 lg:grid-cols-[1.02fr_0.98fr] lg:px-12 lg:py-28">
          <div className="space-y-10">
            <Reveal className="space-y-5">
              <div className="eyebrow">What lands in your hands</div>
              <h2 className="balanced max-w-2xl text-4xl font-semibold tracking-[-0.07em] text-[var(--color-bone)] sm:text-5xl">
                A product you can actually launch, run, or hand to your team.
              </h2>
            </Reveal>

            <div className="grid gap-8 sm:grid-cols-2">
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

          <Reveal className="rounded-[2rem] border border-[var(--color-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))] p-6 sm:p-8 lg:p-10">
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

      <section className="section-shell" id="contact">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 sm:px-10 lg:grid-cols-[0.84fr_1.16fr] lg:px-12 lg:py-28">
          <Reveal className="space-y-8">
            <div className="eyebrow">Contact</div>
            <h2 className="balanced max-w-lg text-4xl font-semibold tracking-[-0.07em] text-[var(--color-bone)] sm:text-5xl">
              Send the idea. We will shape the product.
            </h2>
            <p className="section-copy max-w-lg">
              No giant brief required. Tell us what should exist, why it
              matters, and how fast you want to move.
            </p>
            <div className="space-y-3 border-t border-[var(--color-border)] pt-5">
              <p className="surface-label">Direct line</p>
              <a
                className="inline-block text-2xl font-medium tracking-[-0.04em] text-[var(--color-bone)] hover:text-[var(--color-accent-strong)]"
                href={`mailto:${contactEmail}`}
              >
                {contactEmail}
              </a>
              <p className="text-sm leading-7 text-[var(--color-mist)] sm:text-base">
                Best for founders, operators, and teams that want one build
                partner to carry the work from concept to delivery.
              </p>
            </div>
          </Reveal>

          <Reveal className="rounded-[2rem] border border-[var(--color-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.015))] p-6 sm:p-8 lg:p-10">
            <div className="mb-8 grid gap-4 border-b border-[var(--color-border)] pb-5 sm:grid-cols-[1fr_auto] sm:items-end">
              <div className="space-y-2">
                <p className="surface-label">Start with the idea</p>
                <h3 className="text-2xl font-medium tracking-[-0.04em] text-[var(--color-bone)]">
                  Rough is fine. Clear comes later.
                </h3>
              </div>
              <p className="max-w-xs text-sm leading-7 text-[var(--color-mist)]">
                We can help turn it into scope, stack, and software.
              </p>
            </div>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-8 text-sm text-[var(--color-mist)] sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <p>noir.run</p>
        <p>Integrated full-stack product delivery from idea to finished software.</p>
      </footer>
    </main>
  );
}

function HeroSection() {
  return (
    <section className="section-shell relative min-h-screen overflow-hidden">
      <HeroCanvas />

      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 sm:px-10 lg:px-12">
        <header className="flex items-center justify-between gap-6 py-6">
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
            Send the idea
          </a>
        </header>

        <div className="grid flex-1 items-end gap-14 pb-12 pt-10 sm:pb-14 sm:pt-18 lg:grid-cols-[1.1fr_0.9fr] lg:gap-18 lg:pb-18 lg:pt-24">
          <div className="space-y-10">
            <Reveal className="space-y-8">
              <div className="eyebrow">{heroContent.eyebrow}</div>
              <div className="space-y-6">
                <h1 className="balanced max-w-5xl text-[clamp(4rem,11vw,8.75rem)] font-semibold leading-[0.84] tracking-[-0.1em] text-[var(--color-bone)]">
                  {heroContent.title}
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-[var(--color-mist)] sm:text-xl">
                  {heroContent.summary}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  className="solid-button inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-medium tracking-[0.04em]"
                  href={heroContent.primaryCta.href}
                >
                  {heroContent.primaryCta.label}
                </a>
                <a
                  className="outline-button inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-medium tracking-[0.04em] text-[var(--color-bone)]"
                  href={heroContent.secondaryCta.href}
                >
                  {heroContent.secondaryCta.label}
                </a>
              </div>
            </Reveal>

            <Reveal className="grid gap-4 border-t border-[var(--color-border)] pt-5 text-sm text-[var(--color-mist)] sm:grid-cols-3">
              {heroContent.notes.map((note) => (
                <p key={note}>{note}</p>
              ))}
            </Reveal>
          </div>

          <Reveal
            className="relative self-stretch rounded-[2rem] border border-[var(--color-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.01))] p-6 sm:p-8"
            delay={0.1}
            y={40}
          >
            <div className="flex h-full flex-col justify-between gap-12">
              <div className="space-y-4">
                <p className="surface-label">noir.run / delivery stack</p>
                <div className="thin-rule" />
                <h2 className="max-w-sm text-2xl font-medium tracking-[-0.05em] text-[var(--color-bone)] sm:text-[2rem]">
                  {heroContent.panelTitle}
                </h2>
              </div>
              <div className="space-y-4">
                {heroContent.panelItems.map((item, index) => (
                  <div
                    className="flex items-center justify-between gap-4 border-t border-[var(--color-border)] pt-4"
                    key={item}
                  >
                    <span className="text-sm tracking-[0.24em] text-[var(--color-accent)]">
                      0{index + 1}
                    </span>
                    <span className="text-right text-lg font-medium tracking-[-0.04em] text-[var(--color-bone)]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
