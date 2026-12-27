export type ResearchDepth = "basic" | "standard" | "deep";

export interface Citation {
  id: string;
  label: string;
  sourceTitle: string;
  url: string;
  excerpt: string;
  verified: boolean;
}

export interface GraphNode {
  id: string;
  label: string;
  x: number;
  y: number;
  group: "core" | "claim" | "source" | "risk";
  summary: string;
  evidenceCount: number;
}

export interface GraphEdge {
  from: string;
  to: string;
  strength: number;
}

export interface Investigation {
  id: string;
  prompt: string;
  depth: ResearchDepth;
  status: "done" | "running";
  duration: string;
  createdAt: string;
  sourceCount: number;
  summary: string;
  keyClaims: string[];
  citations: Citation[];
  openQuestions: string[];
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export interface CreditPack {
  id: string;
  name: string;
  priceInr: number;
  basic: number;
  standard: number;
  deep: number;
  badge?: string;
  description: string;
  isStarter?: boolean;
}

/**
 * Monotonically increasing value-per-rupee credit packs
 * (fixes the current/ pricing inversion where ₹11 beat ₹25/₹45/₹80).
 */
export const CREDIT_PACKS: CreditPack[] = [
  {
    id: "starter",
    name: "Starter Pack",
    priceInr: 0,
    basic: 3,
    standard: 1,
    deep: 1,
    description: "Included free with every new SCAR account.",
    isStarter: true,
  },
  {
    id: "pack-11",
    name: "Quick Pack",
    priceInr: 11,
    basic: 5,
    standard: 2,
    deep: 1,
    description: "Ideal for weekend papers and quick fact-checks.",
  },
  {
    id: "pack-25",
    name: "Research Pack",
    priceInr: 25,
    basic: 14,
    standard: 6,
    deep: 3,
    badge: "Most popular",
    description: "Best balance for active projects and lit reviews.",
  },
  {
    id: "pack-45",
    name: "Studio Pack",
    priceInr: 45,
    basic: 28,
    standard: 12,
    deep: 6,
    description: "Built for deep multi-source sprint investigations.",
  },
  {
    id: "pack-80",
    name: "Pro Pack",
    priceInr: 80,
    basic: 56,
    standard: 24,
    deep: 12,
    badge: "Best value",
    description: "Highest credits per rupee for continuous research.",
  },
];

export const DEPTH_META: Record<
  ResearchDepth,
  { label: string; sources: string; avgTime: string; bestFor: string }
> = {
  basic: {
    label: "Basic",
    sources: "15–25 sources",
    avgTime: "~2–4 min",
    bestFor: "Fast overview with verified claims & links",
  },
  standard: {
    label: "Standard",
    sources: "30–40 sources",
    avgTime: "~6–9 min",
    bestFor: "Cross-referencing competing claims & nuances",
  },
  deep: {
    label: "Deep",
    sources: "45+ sources",
    avgTime: "~12–16 min",
    bestFor: "Full paper trail, synthesis, and dense knowledge graph",
  },
};

export const INITIAL_INVESTIGATIONS: Investigation[] = [
  {
    id: "inv-coloros",
    prompt:
      "Conduct a deep research on ColorOS UI design and iOS Phone Dialer. I want to make an android app to make calls for OPPO's ColorOS",
    depth: "deep",
    status: "done",
    duration: "16:37",
    createdAt: "Today · 16:37",
    sourceCount: 49,
    summary:
      "ColorOS, OPPO's Android-based skin, utilizes ODialer as its native calling application, characterized by a minimalist, iOS-inspired aesthetic and features like automatic call recording. Developers building a calling app for this ecosystem should align with ColorOS's frosted glass effects, rounded iconography, and strict Android Telecom / permission requirements.",
    keyClaims: [
      "ODialer serves as the official native dialer for ColorOS and supports OnePlus devices on Android 15 or newer.",
      "The ColorOS design philosophy draws heavily from iOS with minimalist 2D surfaces, rounded square icons, and frosted glass panels.",
      "Core functional expectations include categorized call history, local automatic call recording, and banner vs. full-screen incoming call modes.",
      "Third-party dialers must integrate Android RoleManager (ROLE_DIALER) and handle ColorOS background battery policies cleanly.",
    ],
    citations: [
      {
        id: "c1",
        label: "01",
        sourceTitle: "ODialer for Android — Official Feature Overview",
        url: "https://example.com/odialer-overview",
        excerpt: "ODialer aligns with ColorOS visual language including call recording and categorized logs.",
        verified: true,
      },
      {
        id: "c2",
        label: "02",
        sourceTitle: "OPPO Community — ColorOS 15/16 Dialer Design Update",
        url: "https://example.com/coloros-dialer-update",
        excerpt: "Translucent blur layers and flexible banner-vs-fullscreen incoming call reminders.",
        verified: true,
      },
      {
        id: "c3",
        label: "03",
        sourceTitle: "Android Developers — Build a Replacement Phone App",
        url: "https://developer.android.com/develop/connectivity/telecom/dialer-app",
        excerpt: "Apps must request ROLE_DIALER via RoleManager and implement InCallService.",
        verified: true,
      },
    ],
    openQuestions: [
      "How does regional compliance affect automatic call recording disclosures across India vs. EU builds?",
      "Which ColorOS APIs govern lock-screen wake behavior for custom InCallService overlays?",
    ],
    nodes: [
      { id: "n1", label: "ColorOS Dialer", x: 300, y: 150, group: "core", summary: "Central architecture for a custom OPPO calling app.", evidenceCount: 19 },
      { id: "n2", label: "Frosted Glass UI", x: 130, y: 80, group: "claim", summary: "iOS-inspired translucent sheets, soft radii, and low visual clutter.", evidenceCount: 12 },
      { id: "n3", label: "ODialer Parity", x: 470, y: 85, group: "claim", summary: "Categorized call history, speed dial, and local call recording.", evidenceCount: 14 },
      { id: "n4", label: "ROLE_DIALER API", x: 140, y: 230, group: "source", summary: "Android Telecom framework requirements for default phone apps.", evidenceCount: 11 },
      { id: "n5", label: "Battery & Perms", x: 465, y: 230, group: "risk", summary: "Aggressive OEM background limits affecting incoming call rings.", evidenceCount: 9 },
    ],
    edges: [
      { from: "n1", to: "n2", strength: 0.92 },
      { from: "n1", to: "n3", strength: 0.88 },
      { from: "n1", to: "n4", strength: 0.85 },
      { from: "n1", to: "n5", strength: 0.76 },
      { from: "n2", to: "n3", strength: 0.54 },
    ],
  },
  {
    id: "inv-scam",
    prompt:
      "PS 1: Scam, Fake Internship & Phishing Checker for College Students Domain: Web / Python Basics & Digital Safety The Problem: First-year students constantly get targeted by fake \"pay ₹500 for an internship certificate\", suspicious scholarship links, and WhatsApp/Telegram phishing messages. What to Research: Collect and study 15–20 real scam/spam patterns targeting students (suspicious domain tricks, urgency phrases, fake HR emails, shortened URLs) and document the red flags.",
    depth: "basic",
    status: "done",
    duration: "13:15",
    createdAt: "Today · 14:20",
    sourceCount: 21,
    summary:
      "Scams targeting college students—fake internships, fraudulent scholarships, and messaging phishing—rely on demanding upfront fees, manufacturing urgency, and operating via unofficial channels like personal Gmail addresses or Telegram groups. Legitimate internship programs and government scholarship portals never charge applicants to apply or receive certificates.",
    keyClaims: [
      "Upfront registration fees (e.g., ₹299–₹1,500) for internship certificates are the strongest single indicator of fraud.",
      "Lookalike domains frequently swap characters (typosquatting) or hide destinations behind URL shorteners.",
      "Urgency triggers ('last 2 hours', 'confirm slot now') bypass normal verification habits among first-year students.",
    ],
    citations: [
      {
        id: "s1",
        label: "01",
        sourceTitle: "Cyber Dost — Student Internship Scam Advisory",
        url: "https://example.com/cyberdost-advisory",
        excerpt: "Verify employer domains directly; never pay upfront deposits via UPI for offer letters.",
        verified: true,
      },
      {
        id: "s2",
        label: "02",
        sourceTitle: "AICTE Fraud Alert — Unverified Certificate Programs",
        url: "https://example.com/aicte-alert",
        excerpt: "Approved internships do not solicit certificate fees over WhatsApp or Telegram.",
        verified: true,
      },
    ],
    openQuestions: [
      "Which lightweight URL heuristics catch newly registered lookalike domains with minimal false positives?",
    ],
    nodes: [
      { id: "p1", label: "Student Scams", x: 300, y: 150, group: "core", summary: "Taxonomies of internship & scholarship phishing targeting freshmen.", evidenceCount: 21 },
      { id: "p2", label: "Upfront Fee Trap", x: 135, y: 90, group: "risk", summary: "Requests for ₹500 certificate or security deposit via UPI.", evidenceCount: 10 },
      { id: "p3", label: "Urgency Copy", x: 470, y: 95, group: "claim", summary: "Artificial deadlines pressuring instant clicks or payments.", evidenceCount: 8 },
      { id: "p4", label: "Lookalike URLs", x: 200, y: 240, group: "source", summary: "Shortened links and spoofed HR subdomains.", evidenceCount: 7 },
    ],
    edges: [
      { from: "p1", to: "p2", strength: 0.95 },
      { from: "p1", to: "p3", strength: 0.82 },
      { from: "p1", to: "p4", strength: 0.78 },
    ],
  },
];

([
  ["How can students spot fake scholarship links?", "standard", 34, "Yesterday"],
  ["Compare budgeting methods for hostel students", "basic", 19, "22 Dec"],
  ["What makes a phone dialer easy to use one-handed?", "deep", 46, "19 Dec"],
  ["How do UPI collect-request scams work?", "basic", 23, "15 Dec"],
] as const).forEach(([prompt, depth, sourceCount, createdAt], i) => {
  INITIAL_INVESTIGATIONS.push({
    ...INITIAL_INVESTIGATIONS[INITIAL_INVESTIGATIONS.length - 1 - i],
    id: `sample-${i}`,
    prompt,
    depth,
    sourceCount,
    createdAt,
    duration: "sample",
    summary: `Sample report for “${prompt}”. The content is made up for demonstration.`,
    keyClaims: ["This is a made-up claim for layout preview."],
    citations: [{ id: `sc-${i}`, label: "01", sourceTitle: "Sample source", url: "https://example.com", excerpt: "Placeholder excerpt.", verified: true }],
    openQuestions: ["What should a real investigation check next?"],
    nodes: [{ id: "a", label: "Question", x: 300, y: 150, group: "core", summary: prompt, evidenceCount: 1 }],
    edges: [],
  });
});

export const LANDING_SAMPLE_REPORT = {
  question: "Why do leaves change color in autumn?",
  unverifiedAnswer:
    "Leaves change color because cold weather kills the chlorophyll and turns them orange and yellow automatically when winter starts.",
  verifiedSummary:
    "Shorter daylight hours—not just cold snaps—trigger deciduous trees to slow chlorophyll production. As green chlorophyll breaks down, yellow and orange carotenoid pigments that were already present become visible, while trapped sugars generate red anthocyanins in sunny, crisp days.",
  claims: [
    {
      text: "Photoperiod (shorter days) initiates chlorophyll breakdown prior to frost.",
      source: "US Forest Service · Science of Fall Colors",
      confidence: 96,
      verified: true,
    },
    {
      text: "Yellow/orange carotenoids are present inside the leaf throughout summer.",
      source: "Harvard Forest · Autumn Pigment Physiology",
      confidence: 94,
      verified: true,
    },
    {
      text: "Bright sunny days + cool nights amplify red anthocyanin production.",
      source: "Journal of Experimental Botany (2024)",
      confidence: 89,
      verified: true,
    },
  ],
};

export const DEMO_USER = {
  email: "ahamviraj@scarai.zeta",
  name: "Viraj",
};
