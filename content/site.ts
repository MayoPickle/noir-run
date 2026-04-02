export type NavItem = {
  label: string;
  href: `#${string}`;
};

export type Capability = {
  index: string;
  title: string;
  summary: string;
  details: string;
};

export type ProcessStep = {
  id: string;
  label: string;
  title: string;
  timing: string;
  body: string;
  outcome: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type CaseStudy = {
  category: string;
  details: string;
  href?: string;
  name: string;
  summary: string;
  tags: string[];
};

export type ContactFormState = {
  name: string;
  email: string;
  company: string;
  projectBrief: string;
};

type Principle = {
  title: string;
  body: string;
};

type ProofPoint = {
  title: string;
  body: string;
};

export const contactEmail = "hello@noir.run";

export const navItems: NavItem[] = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Why us", href: "#why" },
  { label: "Process", href: "#process" },
  { label: "Proof", href: "#proof" },
  { label: "Cases", href: "#cases" },
  { label: "Contact", href: "#contact" },
];

export const heroContent = {
  eyebrow: "AI launch partner",
  title: "Ideas, shipped.",
  summary:
    "noir.run turns rough business intent into working AI systems, internal tools, and launch-ready builds in short, focused cycles.",
  primaryCta: {
    label: "Start a conversation",
    href: "#contact",
  },
  secondaryCta: {
    label: "See the process",
    href: "#process",
  },
  notes: [
    "Senior execution over oversized teams.",
    "Working software over long alignment loops.",
    "Launch-minded scope from day one.",
  ],
};

export const capabilityIntro =
  "We work where speed matters, the business problem is real, and the useful version can be shipped fast enough to learn from live use.";

export const capabilities: Capability[] = [
  {
    index: "01",
    title: "AI workflow systems",
    summary:
      "Agentic flows, copilots, and operational automations shaped around one specific bottleneck.",
    details:
      "We focus on systems that reduce repetitive work, tighten decision loops, and give teams something they can run immediately.",
  },
  {
    index: "02",
    title: "Internal tools",
    summary:
      "Custom interfaces, dashboards, and internal products built around how your team already moves.",
    details:
      "The goal is not more software. The goal is less friction between the work that should happen and the tools your team has to touch.",
  },
  {
    index: "03",
    title: "Rapid launch builds",
    summary:
      "Thin-slice websites, MVPs, and product surfaces designed to validate value in the open.",
    details:
      "When the market signal matters more than polish theater, we scope for sharpness, speed, and something real to react to.",
  },
];

export const whyHeadline = "Fast execution is a design decision, not a personality trait.";

export const principles: Principle[] = [
  {
    title: "Small room, strong signal",
    body:
      "You work with a focused team that keeps decisions close to the work instead of routing progress through layers of translation.",
  },
  {
    title: "Less deck, more artifact",
    body:
      "We replace long cycles of alignment with prototypes, interfaces, and AI flows you can evaluate in motion.",
  },
  {
    title: "Launch is the midpoint",
    body:
      "The first release is meant to run. Then we tighten, extend, and learn from real usage rather than abstract debate.",
  },
];

export const processSteps: ProcessStep[] = [
  {
    id: "frame",
    label: "Frame",
    title: "Find the sharpest useful version.",
    timing: "2-5 days",
    body:
      "We identify the real bottleneck, the audience that matters first, and the thinnest release that can create signal instead of just optics.",
    outcome:
      "A narrow scope, a concrete user flow, and a build path the team can commit to without guesswork.",
  },
  {
    id: "build",
    label: "Build",
    title: "Turn intent into a working surface.",
    timing: "1-3 weeks",
    body:
      "Design, implementation, and content move together. The goal is a usable system or site, not a pile of disconnected approvals.",
    outcome:
      "A live product surface with the core interaction, brand posture, and edge cases handled well enough to release.",
  },
  {
    id: "run",
    label: "Run",
    title: "Ship, observe, tighten.",
    timing: "post-launch",
    body:
      "Once something is real, the next questions become obvious. We refine with evidence, extend what is working, and cut what is not.",
    outcome:
      "A launch that becomes the base layer for iteration instead of a handoff point where momentum disappears.",
  },
];

export const proofPoints: ProofPoint[] = [
  {
    title: "Weeks, not quarters",
    body:
      "We bias toward a sharp first release that proves the workflow, then expand from evidence instead of overbuilding upfront.",
  },
  {
    title: "Senior density",
    body:
      "We keep teams lean so communication stays direct and execution quality does not get diluted across handoffs.",
  },
  {
    title: "Built for live use",
    body:
      "Even early releases are scoped to operate in the real world, not just look persuasive in a review meeting.",
  },
  {
    title: "Clear fit, clear no",
    body:
      "We are strongest when the problem is important, the timeline matters, and the useful version can be defined sharply.",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    category: "Document Intelligence",
    name: "Docura",
    href: "https://docura.noir.run",
    summary:
      "A mobile-first document vault that uses AI Smart Scan to recognize files, extract structured fields, and organize important records automatically.",
    details:
      "Docura handles photos, PDFs, text, and Word files, then stores documents and attachments in a secure system built for real personal document management.",
    tags: ["AI smart scan", "OCR + extraction", "Secure storage"],
  },
  {
    category: "AI Coaching Product",
    name: "TrainTrack",
    summary:
      "An AI football coach that chats with players, builds customized training plans, and turns them into trackable day-by-day tasks.",
    details:
      "TrainTrack combines conversational coaching, plan generation, and progress tracking in one cross-platform product built for repeat training use.",
    tags: ["AI coach chat", "Training plans", "Progress tracking"],
  },
  {
    category: "File Handoff Tool",
    name: "PickPod",
    summary:
      "A lightweight file locker that lets people upload and retrieve files with a 6-digit code, without creating an account.",
    details:
      "PickPod is built for fast handoff: upload, share the code, retrieve the file, and let automatic expiration and cleanup handle the rest.",
    tags: ["6-digit pickup", "TTL cleanup", "Fast file drop"],
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "What kind of work is a fit?",
    answer:
      "Projects that need a real first release fast: AI workflow tools, internal products, sharp launch sites, and thin-slice MVPs with a clear business goal.",
  },
  {
    question: "How quickly do you typically move?",
    answer:
      "Direction-setting happens in days. Most v1 scopes land in short cycles measured in weeks, with the first useful version defined before we add surface area.",
  },
  {
    question: "Do you replace an internal product team?",
    answer:
      "Usually no. We can operate as a focused shipping partner, an acceleration layer for an existing team, or the initial build team before something gets staffed out.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We keep momentum where it matters: cleanup, extension, instrumentation, and a tighter next scope based on real use instead of speculative planning.",
  },
];
