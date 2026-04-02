export type NavItem = {
  label: string;
  href: `#${string}`;
};

export type Capability = {
  index: string;
  kicker: string;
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
  { label: "Scope", href: "#capabilities" },
  { label: "Model", href: "#why" },
  { label: "Flow", href: "#process" },
  { label: "Delivery", href: "#proof" },
  { label: "Contact", href: "#contact" },
];

export const heroContent = {
  eyebrow: "Integrated full-stack product studio",
  title: "From one sharp idea to one finished product.",
  summary:
    "noir.run scopes, designs, engineers, integrates, and deploys digital products for teams that want one accountable partner instead of a chain of vendors.",
  primaryCta: {
    label: "Send the idea",
    href: "#contact",
  },
  secondaryCta: {
    label: "See how we work",
    href: "#process",
  },
  notes: [
    "Product direction, brand, UX, frontend, backend, AI, and deployment.",
    "Built by one compact team, not passed across departments.",
    "Delivered as usable software, not presentation artifacts.",
  ],
  panelTitle: "What we actually carry",
  panelItems: [
    "product framing",
    "brand and interface",
    "frontend and backend",
    "AI and integrations",
    "deployment and handoff",
  ],
};

export const capabilityIntro =
  "Most teams do not need more agencies. They need one build partner who can turn a rough brief into a coherent product system and carry it all the way through release.";

export const capabilities: Capability[] = [
  {
    index: "01",
    kicker: "Scope",
    title: "Product definition before production chaos.",
    summary:
      "We turn raw intent into a product shape, a release path, and a clear first version worth building.",
    details:
      "That means audience, workflow, edge constraints, and technical direction get decided early enough to save weeks later.",
  },
  {
    index: "02",
    kicker: "Design",
    title: "Interface, brand, and product behavior built together.",
    summary:
      "The product should feel coherent because the UX, visual system, and interaction model were designed inside the same loop as the build.",
    details:
      "We do not split brand posture from product experience. Both need to support the same outcome.",
  },
  {
    index: "03",
    kicker: "Engineering",
    title: "Frontend and backend handled as one system.",
    summary:
      "Client surfaces, server logic, data flow, auth, dashboards, and operational paths are built together instead of thrown over a wall.",
    details:
      "That keeps delivery tighter, cuts rework, and makes the finished product feel deliberate all the way through.",
  },
  {
    index: "04",
    kicker: "AI + Ops",
    title: "AI, integrations, and deployment where they belong.",
    summary:
      "When the product needs automation, agents, third-party tooling, or internal workflow logic, we design it into the stack rather than bolt it on after the fact.",
    details:
      "The output is not a flashy layer. It is a product that can run in the real world and be handed to your team cleanly.",
  },
];

export const whyHeadline = "Most product timelines slip in the gaps between teams.";

export const principles: Principle[] = [
  {
    title: "One room, fewer translations",
    body:
      "Strategy, design, engineering, and AI decisions stay close to the work, so the build does not stall in handoff loops.",
  },
  {
    title: "The deliverable is the product",
    body:
      "We are not optimizing for mockups, decks, or partially solved scopes. The thing we are aiming at is finished software.",
  },
  {
    title: "Senior execution density",
    body:
      "A smaller, sharper team means decisions happen faster and the product quality does not get diluted across layers of coordination.",
  },
];

export const processSteps: ProcessStep[] = [
  {
    id: "define",
    label: "Define",
    title: "Scope the real product.",
    timing: "2-4 days",
    body:
      "We pressure-test the idea, define the job to be done, map the first release, and choose the stack that fits the actual use case.",
    outcome:
      "A build brief with clear priorities, constraints, delivery shape, and a product worth moving on immediately.",
  },
  {
    id: "shape",
    label: "Shape",
    title: "Design the surface and the system.",
    timing: "3-7 days",
    body:
      "Brand direction, product flow, screen structure, and system behavior are shaped together so execution does not fork into disconnected tracks.",
    outcome:
      "A coherent product direction that makes the build faster instead of creating a separate approval maze.",
  },
  {
    id: "build",
    label: "Build",
    title: "Engineer the full stack in one pass.",
    timing: "1-4 weeks",
    body:
      "Frontend, backend, data, integrations, and AI workflow logic move as one delivery stream with the core product always in view.",
    outcome:
      "A working product with the real logic, operational paths, and user experience connected end to end.",
  },
  {
    id: "deliver",
    label: "Deliver",
    title: "Ship it cleanly.",
    timing: "live + handoff",
    body:
      "We handle release, polish the last operational details, and leave you with something your team can actually run, share, or extend.",
    outcome:
      "A deployed product, not a partial handoff that still requires another team to make it real.",
  },
];

export const proofPoints: ProofPoint[] = [
  {
    title: "A working product surface",
    body:
      "The core experience exists, moves well, and reflects the brand and behavior the product actually needs.",
  },
  {
    title: "The stack behind it",
    body:
      "Server logic, data handling, integrations, auth paths, and operational tooling are part of the delivery, not future promises.",
  },
  {
    title: "AI where it is useful",
    body:
      "If AI belongs in the product, it ships with the right workflow, controls, and interfaces for real use.",
  },
  {
    title: "Deployment and handoff",
    body:
      "The product is live or delivery-ready, with enough structure that your team can operate it instead of restarting the work.",
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "What do you need from us to start?",
    answer:
      "A rough idea, a business problem, or a target launch is enough. We can help turn that into scope, stack, and product direction.",
  },
  {
    question: "Do you cover backend and AI too?",
    answer:
      "Yes. noir.run is meant to be end to end: product framing, UX, frontend, backend, integrations, AI workflows, and deployment.",
  },
  {
    question: "What kind of things do you build?",
    answer:
      "Launch sites, internal tools, AI workflow products, customer-facing apps, thin-slice MVPs, and focused operational systems that need to become real fast.",
  },
  {
    question: "Can you work with an internal team?",
    answer:
      "Yes. We can own the initial product loop, accelerate an existing team, or hand off a clean first version for your team to extend.",
  },
];
