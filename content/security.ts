export type SecurityIconName =
  | "shield"
  | "key"
  | "pulse"
  | "message"
  | "lock"
  | "layers"
  | "terminal"
  | "stack"
  | "search"
  | "spark";

export type SecurityPrinciple = {
  body: string;
  icon: SecurityIconName;
  title: string;
};

export type ProtectionArea = {
  body: string;
  icon: SecurityIconName;
  title: string;
};

export type DisclosureStep = {
  body: string;
  title: string;
};

export type SecurityFaqItem = {
  answer: string;
  question: string;
};

export const securityEmail = "security@noir.run";

export const securityHeroNotes = [
  "Responsible disclosure is part of how we improve the platform.",
  "We favor clear access boundaries, measured risk, and steady hardening over inflated claims.",
  "Security practices evolve with the product, the infrastructure, and what we learn in production.",
];

export const securityPrinciples: SecurityPrinciple[] = [
  {
    icon: "shield",
    title: "Protect user data",
    body:
      "We aim to minimize unnecessary exposure and handle product data with care throughout storage, processing, and transmission.",
  },
  {
    icon: "key",
    title: "Limit access by design",
    body:
      "Administrative access is intentionally scoped and kept as narrow as practical so fewer systems, secrets, and people can create unnecessary risk.",
  },
  {
    icon: "pulse",
    title: "Monitor and improve continuously",
    body:
      "Logs, operational signals, maintenance, and review all help us catch issues earlier and keep the stack moving in the right direction.",
  },
  {
    icon: "message",
    title: "Respond quickly and transparently",
    body:
      "When a credible issue is reported or detected, we investigate, remediate, and communicate material updates as appropriate.",
  },
];

export const protectionAreas: ProtectionArea[] = [
  {
    icon: "lock",
    title: "Encryption in transit",
    body:
      "We use standard transport-layer protections to reduce the risk of interception when data moves between users, services, and infrastructure.",
  },
  {
    icon: "key",
    title: "Access controls",
    body:
      "We restrict administrative and production access to the systems and people that need it, with an emphasis on scoped permissions and reviewable access paths.",
  },
  {
    icon: "terminal",
    title: "Credential handling",
    body:
      "Sensitive credentials should live in environment-level configuration or secret-management tooling rather than source code, client bundles, or informal sharing channels.",
  },
  {
    icon: "layers",
    title: "Environment isolation",
    body:
      "We separate environments and configuration boundaries where practical so testing, staging, and production do not blur into the same risk surface.",
  },
  {
    icon: "search",
    title: "Logging and monitoring",
    body:
      "Operational logs and service signals help us investigate abnormal behavior, support incident review, and improve visibility into important events.",
  },
  {
    icon: "stack",
    title: "Dependency and infrastructure hygiene",
    body:
      "We work to keep dependencies current, reduce unnecessary surface area, review configuration changes carefully, and retire stale components when they are no longer needed.",
  },
];

export const disclosureSteps: DisclosureStep[] = [
  {
    title: "Email us",
    body:
      "Send reports to security@noir.run and describe the affected feature, endpoint, flow, or asset as clearly as you can.",
  },
  {
    title: "Include reproduction details",
    body:
      "Helpful reports include reproduction steps, impact, expected versus actual behavior, and any screenshots, logs, or proof-of-concept material that help us verify quickly.",
  },
  {
    title: "Give us time to investigate",
    body:
      "Please allow reasonable time for investigation and remediation before public disclosure so we can reduce risk for users and partners first.",
  },
];

export const incidentResponsePhases = [
  "Investigate scope",
  "Contain active risk",
  "Remediate root cause",
  "Communicate material updates",
];

export const securityFaqItems: SecurityFaqItem[] = [
  {
    question: "How do I report a vulnerability?",
    answer:
      "Email security@noir.run with a clear description of the issue, affected URLs or features, reproduction steps, and anything else that helps us verify the report responsibly.",
  },
  {
    question: "Do you offer a bug bounty?",
    answer:
      "We do not publish a standing bug bounty on this page. Contact us for current policy details.",
  },
  {
    question: "How quickly do you respond?",
    answer:
      "We aim to acknowledge credible reports promptly. Exact timing depends on severity, report quality, and current operational context.",
  },
  {
    question: "Can I disclose findings publicly?",
    answer:
      "Please give us reasonable time to investigate and remediate before public disclosure. Coordinated disclosure helps protect users while the issue is being addressed.",
  },
  {
    question: "Where can I learn about privacy?",
    answer:
      "Privacy-related information belongs on the privacy policy page. You can find the current placeholder route at /privacy.",
  },
];
