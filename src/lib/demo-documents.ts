import type {
  DemoDocument,
  DocumentAnalysis,
  MetricItem,
  RiskItem,
} from "../types/document.ts";

export const DEMO_DOCUMENTS: DemoDocument[] = [
  {
    id: "freelance-msa",
    name: "Freelance Software MSA",
    fileName: "Northstar_Freelance_MSA_2026.md",
    category: "Legal Contract",
    badge: "2 High Risks",
    content: `# MASTER SERVICES AGREEMENT (MSA)

Effective Date: October 15, 2026
Between: Northstar Logistics Inc. ("Client") and Independent Software Contractor ("Developer").

## 1. Scope of Work & Deliverables
Developer agrees to design, build, and deploy the Northstar Partner Portal MVP using Next.js, TypeScript, and PostgreSQL.
- Milestone 1 (UI & Auth): Due November 5, 2026 — $2,800 USD
- Milestone 2 ( Shipment Tracking API & Dashboard): Due November 26, 2026 — $3,200 USD
- Milestone 3 (AI Exception Alerts & Launch): Due December 14, 2026 — $2,400 USD
Total Fixed Project Fee: $8,400 USD.

## 2. Payment Terms
Client shall pay approved invoices on Net-45 payment terms following written milestone sign-off. Late payments accrue interest at 1.0% per month after a 15-day grace period.

## 3. Revisions & Acceptance
Developer shall provide unlimited design and feature revisions during each milestone phase at no additional charge until Client grants final written satisfaction.

## 4. Intellectual Property
Upon full payment of each milestone invoice, Developer assigns all right, title, and interest in custom deliverables to Client. Pre-existing Developer libraries remain Developer's property, with a perpetual non-exclusive license granted to Client.

## 5. Confidentiality & Non-Solicitation
Both parties agree to protect confidential information for 3 years. Developer agrees not to directly solicit Client's enterprise customers for 12 months post-termination.

## 6. Termination
Client may terminate this Agreement at any time with 7 calendar days' written notice. Upon termination, Client will pay only for fully completed and signed-off milestones; work-in-progress on unapproved milestones shall not be compensated.`,
    precomputedAnalysis: {
      documentTitle: "Northstar Logistics — Master Services Agreement",
      documentType: "Legal Contract / MSA",
      executiveSummary:
        "Fixed-price software development contract ($8,400 across 3 milestones) to build the Northstar Partner Portal MVP by December 14, 2026. While IP transfer upon payment is well-structured, the agreement contains unfavourable contractor clauses around unlimited revisions, Net-45 payouts, and unpaid work-in-progress on termination.",
      keyMetrics: [
        { label: "Total Contract Value", value: "$8,400 USD" },
        { label: "Payment Schedule", value: "Net-45 after sign-off" },
        { label: "Final Delivery", value: "Dec 14, 2026 (3 milestones)" },
        { label: "Termination Notice", value: "7 calendar days" },
      ],
      keyHighlights: [
        "Three structured milestones: $2,800 (UI & Auth), $3,200 (API & Dashboard), and $2,400 (AI Alerts & Launch).",
        "IP ownership transfers only upon full payment of each milestone, protecting pre-existing developer tools.",
        "Confidentiality lasts 3 years with a narrow 12-month customer non-solicitation clause.",
      ],
      risksAndFlags: [
        {
          title: "Unlimited Revisions Clause (Scope Creep Trap)",
          severity: "high",
          detail:
            "Section 3 requires unlimited design and feature revisions at no extra cost until subjective satisfaction, risking indefinite unpaid hours.",
          quote:
            "Developer shall provide unlimited design and feature revisions during each milestone phase at no additional charge...",
        },
        {
          title: "Unpaid Work-in-Progress Upon Termination",
          severity: "high",
          detail:
            "Section 6 allows 7-day termination without paying for partially completed milestone work.",
          quote:
            "work-in-progress on unapproved milestones shall not be compensated.",
        },
        {
          title: "Extended Net-45 Payment Terms",
          severity: "medium",
          detail:
            "Waiting 45 days (+ 15-day grace period before late fees) creates significant cash-flow delay for a 2-month MVP.",
          quote:
            "Client shall pay approved invoices on Net-45 payment terms following written milestone sign-off.",
        },
      ],
      actionItems: [
        "Cap Section 3 revisions at 2 rounds per milestone, billing out-of-scope requests at an agreed hourly rate.",
        "Amend Section 6 so pro-rata work-in-progress is paid on a time-spent basis if Client terminates early.",
        "Negotiate payment terms down from Net-45 to Net-14 or require a 25% upfront deposit.",
      ],
      suggestedQuestions: [
        "What are the biggest financial risks for the developer?",
        "When does intellectual property transfer to the client?",
        "Break down all milestone dates and payouts.",
      ],
    },
    demoAnswers: [
      {
        keywords: ["risk", "danger", "trap", "problem", "financial", "риск"],
        answer:
          "There are three primary financial risks in this contract:\n1. **Unlimited Revisions (High Risk):** Section 3 obligates you to perform unlimited feature and design changes for free until the client gives written approval.\n2. **Forfeited Work-in-Progress (High Risk):** Under Section 6, the client can cancel with 7 days' notice and pay $0 for any milestone that isn't 100% signed off yet.\n3. **Slow Cash Flow (Medium Risk):** Section 2 sets Net-45 payment terms plus a 15-day grace period before the 1% late fee kicks in.",
        citation:
          "Section 3: \"unlimited design and feature revisions... at no additional charge\" | Section 6: \"work-in-progress on unapproved milestones shall not be compensated.\"",
      },
      {
        keywords: ["ip", "intellectual", "ownership", "library", "code", "права"],
        answer:
          "Custom deliverables transfer to Northstar Logistics **only after full payment** of each respective milestone invoice. Importantly, your pre-existing code libraries remain 100% yours — the client receives a perpetual non-exclusive license to use them inside the product.",
        citation:
          "Section 4: \"Upon full payment of each milestone invoice, Developer assigns all right, title, and interest in custom deliverables to Client. Pre-existing Developer libraries remain Developer's property...\"",
      },
      {
        keywords: ["milestone", "date", "payout", "payment", "budget", "total", "schedule", "сроки", "оплата"],
        answer:
          "The $8,400 fixed fee is split across three milestones:\n• **Milestone 1 (Nov 5, 2026):** UI & Auth — **$2,800**\n• **Milestone 2 (Nov 26, 2026):** Shipment Tracking API & Dashboard — **$3,200**\n• **Milestone 3 (Dec 14, 2026):** AI Exception Alerts & Launch — **$2,400**\n\nApproved invoices are paid on **Net-45** terms.",
        citation:
          "Section 1: \"Total Fixed Project Fee: $8,400 USD.\" | Section 2: \"Client shall pay approved invoices on Net-45 payment terms\"",
      },
    ],
  },
  {
    id: "saas-invoice",
    name: "Enterprise Cloud & AI Invoice",
    fileName: "CloudScale_Invoice_INV-2026-089.txt",
    category: "Finance / Billing",
    badge: "$4,698.00 Due",
    content: `INVOICE #INV-2026-089
Vendor: CloudScale AI Infrastructure Ltd.
Bill To: FinSight Analytics Corp. (Accounts Payable)
Issue Date: November 1, 2026
Due Date: November 16, 2026 (Net-15)

LINE ITEMS:
1. Managed PostgreSQL High-Availability Cluster (Oct 2026) — 1 unit x $1,150.00 = $1,150.00
2. AI Document Inference Pipeline (18.4M tokens processed) — $1,420.00
3. Dedicated Worker Autoscaling Overages (310 compute hrs @ $3.50/hr) — $1,085.00
4. Priority 24/7 SLA Support Retainer — $695.00

Subtotal: $4,350.00
Sales Tax / VAT (8.0%): $348.00
TOTAL DUE: $4,698.00 USD

BILLING NOTES & TERMS:
- Usage alert: Worker Autoscaling exceeded your monthly 500-hour base quota by 310 hours due to batch ingestion on Oct 19–22.
- Upgrading to the Growth Tier ($3,900/mo flat bundle) before Nov 10 waives up to 1,000 compute overage hours for next cycle.
- Late Fee Policy: Balances unpaid after November 16, 2026 incur a 2.5% monthly late fee and automatic API rate-limiting after 10 days past due.`,
    precomputedAnalysis: {
      documentTitle: "CloudScale AI Infrastructure — Invoice #INV-2026-089",
      documentType: "Commercial B2B Invoice",
      executiveSummary:
        "October 2026 infrastructure and AI inference invoice totaling $4,698.00 USD (including $348.00 tax), payable by November 16, 2026. Includes $1,085.00 in compute overage fees triggered by a mid-month batch workload, with an option to cut recurring costs via a Growth Tier upgrade.",
      keyMetrics: [
        { label: "Total Amount Due", value: "$4,698.00 USD" },
        { label: "Payment Due Date", value: "Nov 16, 2026 (Net-15)" },
        { label: "Overage Charges", value: "$1,085.00 (310 hrs)" },
        { label: "Tax (8% VAT)", value: "$348.00" },
      ],
      keyHighlights: [
        "Core recurring charges: $1,150 PostgreSQL HA cluster, $1,420 AI inference (18.4M tokens), and $695 SLA support.",
        "Batch ingestion spike between Oct 19–22 drove 310 extra compute hours at $3.50/hr.",
        "Switching to the $3,900/mo Growth Tier before Nov 10 includes 1,000 extra compute hours.",
      ],
      risksAndFlags: [
        {
          title: "Production API Rate-Limiting Risk",
          severity: "high",
          detail:
            "Missing the Nov 16 due date by more than 10 days triggers automatic API throttling in addition to a 2.5% monthly fee.",
          quote:
            "Balances unpaid after November 16, 2026 incur a 2.5% monthly late fee and automatic API rate-limiting after 10 days past due.",
        },
        {
          title: "Unoptimized Compute Overages ($1,085.00)",
          severity: "medium",
          detail:
            "Paying $4,350 pre-tax on usage rates costs $450/mo more than the $3,900 flat Growth Tier bundle.",
          quote:
            "Upgrading to the Growth Tier ($3,900/mo flat bundle) before Nov 10 waives up to 1,000 compute overage hours",
        },
      ],
      actionItems: [
        "Schedule $4,698.00 payment before November 16, 2026 to avoid late fees and API throttling.",
        "Evaluate upgrading to the $3,900/mo Growth Tier before the November 10 cutoff to save ~$450/month.",
        "Audit the Oct 19–22 batch ingestion job to verify why worker hours spiked by 310 hours.",
      ],
      suggestedQuestions: [
        "Why is this month's bill higher than usual?",
        "What happens if the invoice is paid late?",
        "How much could we save with the Growth Tier?",
      ],
    },
    demoAnswers: [
      {
        keywords: ["high", "overage", "spike", "why", "extra", "compute"],
        answer:
          "The bill jumped by **$1,085.00** (pre-tax) because worker autoscaling exceeded the 500-hour monthly base quota by **310 hours** ($3.50/hr). According to the billing notes, this spike came from heavy batch ingestion between **October 19 and October 22**.",
        citation:
          "\"Worker Autoscaling exceeded your monthly 500-hour base quota by 310 hours due to batch ingestion on Oct 19–22.\"",
      },
      {
        keywords: ["late", "overdue", "miss", "penalty", "fee", "limit"],
        answer:
          "If unpaid after **November 16, 2026**, a **2.5% monthly late fee** is applied immediately. More critically, once the balance is **10 days past due** (Nov 26), CloudScale automatically enables **API rate-limiting**, which can degrade production traffic.",
        citation:
          "\"Balances unpaid after November 16, 2026 incur a 2.5% monthly late fee and automatic API rate-limiting after 10 days past due.\"",
      },
      {
        keywords: ["save", "growth", "tier", "upgrade", "discount"],
        answer:
          "Your current pre-tax subtotal is **$4,350.00**. Upgrading to the **$3,900/mo Growth Tier** before **November 10** covers up to 1,000 overage hours—saving **$450/month** (plus tax) at similar batch volumes.",
        citation:
          "\"Upgrading to the Growth Tier ($3,900/mo flat bundle) before Nov 10 waives up to 1,000 compute overage hours for next cycle.\"",
      },
    ],
  },
  {
    id: "product-prd",
    name: "AI Support Triage MVP Brief",
    fileName: "PulseDesk_AI_MVP_Spec.md",
    category: "Product Spec",
    badge: "4-Week Sprint",
    content: `# PRODUCT REQUIREMENTS BRIEF: PulseDesk AI Triage MVP

Owner: Product Engineering Team
Target Launch: 4 Weeks from Kickoff
Budget Cap: $6,500

## Problem Statement
Customer support agents spend 3.5 hours daily manually tagging incoming tickets, summarizing long email threads, and routing refund requests across Zendesk and Slack.

## Core MVP Scope (In-Scope)
1. Webhook listener receiving incoming tickets in real time (< 3s latency target).
2. AI Triage Engine using Gemini API to output structured JSON:
   - Category (Billing, Bug, Feature Request, Account Access)
   - Urgency Score (P1–P4)
   - 2-sentence summary + drafted reply suggestion.
3. Lightweight Next.js Supervisor Dashboard showing daily ticket distribution, AI confidence, and one-click Slack escalation.

## Out of Scope for v1 (Phase 2)
- Autonomous auto-sending of customer replies without human approval.
- Bidirectional legacy Salesforce SOAP sync (requires separate security review).

## Open Risks & Dependencies
- Client IT has not yet provisioned staging Zendesk API credentials (needed by Day 4).
- Historical ticket export contains unredacted customer phone numbers and addresses; PII masking middleware must run before external LLM calls.`,
    precomputedAnalysis: {
      documentTitle: "PulseDesk AI Triage MVP — Product Requirements Brief",
      documentType: "Technical Product Spec (PRD)",
      executiveSummary:
        "4-week, $6,500 MVP specification for an automated support ticket triage tool using Next.js, webhooks, and the Gemini API. Aims to eliminate 3.5 hours/day of manual ticket sorting while keeping a human-in-the-loop before sending customer responses.",
      keyMetrics: [
        { label: "Target Timeline", value: "4 Weeks" },
        { label: "Project Budget", value: "$6,500 USD" },
        { label: "Latency SLA", value: "< 3 seconds" },
        { label: "Time Saved Goal", value: "3.5 hrs/agent/day" },
      ],
      keyHighlights: [
        "Real-time webhook ingestion paired with structured JSON classification (Category, P1–P4 Urgency, Summary, Draft Reply).",
        "Next.js Supervisor Dashboard with confidence tracking and one-click Slack escalation.",
        "Clear v1 boundary: human approval required for replies; legacy Salesforce SOAP sync deferred to Phase 2.",
      ],
      risksAndFlags: [
        {
          title: "Unredacted PII in Ticket Payloads",
          severity: "high",
          detail:
            "Historical and live tickets include raw phone numbers and street addresses; sending unmasked PII to external APIs risks compliance breaches.",
          quote:
            "Historical ticket export contains unredacted customer phone numbers and addresses; PII masking middleware must run before external LLM calls.",
        },
        {
          title: "Day-4 Dependency on Zendesk Staging Keys",
          severity: "medium",
          detail:
            "Delays from Client IT in issuing Zendesk sandbox credentials will block webhook integration in Week 1.",
          quote:
            "Client IT has not yet provisioned staging Zendesk API credentials (needed by Day 4).",
        },
      ],
      actionItems: [
        "Request Zendesk staging API credentials from Client IT immediately on Day 1.",
        "Implement regex/NLP PII redaction middleware prior to Gemini API calls.",
        "Confirm in writing that Salesforce SOAP sync and autonomous email replies remain excluded from v1.",
      ],
      suggestedQuestions: [
        "What features are explicitly excluded from v1?",
        "What compliance or security risks are mentioned?",
        "What does the AI Triage Engine need to output?",
      ],
    },
    demoAnswers: [
      {
        keywords: ["exclude", "out of scope", "phase 2", "v1", "not included", "salesforce"],
        answer:
          "Two items are explicitly out of scope for v1 (moved to Phase 2):\n1. **Autonomous customer replies** — every AI-drafted response requires human agent approval.\n2. **Legacy Salesforce SOAP sync** — deferred pending a separate security review.",
        citation:
          "Out of Scope for v1: \"Autonomous auto-sending of customer replies without human approval\" & \"Bidirectional legacy Salesforce SOAP sync\"",
      },
      {
        keywords: ["security", "pii", "compliance", "risk", "redacted", "zendesk"],
        answer:
          "The top compliance risk is **unredacted customer PII** (phone numbers and physical addresses) inside ticket threads, requiring a PII-masking step before sending text to the LLM. Additionally, **Zendesk staging API keys** haven't been provisioned by Client IT yet and are required by Day 4.",
        citation:
          "\"Historical ticket export contains unredacted customer phone numbers and addresses; PII masking middleware must run before external LLM calls.\"",
      },
      {
        keywords: ["output", "triage", "json", "engine", "classify"],
        answer:
          "For every incoming ticket (within a **< 3s** target), the Gemini Triage Engine outputs structured JSON containing:\n• **Category:** Billing, Bug, Feature Request, or Account Access\n• **Urgency Score:** P1 through P4\n• **2-sentence thread summary**\n• **Drafted reply suggestion** for the agent",
        citation:
          "Core MVP Scope #2: \"Category (Billing, Bug, Feature Request, Account Access), Urgency Score (P1–P4), 2-sentence summary + drafted reply suggestion.\"",
      },
    ],
  },
];

export function getDemoDocumentById(id?: string | null): DemoDocument | null {
  if (!id) return null;
  return DEMO_DOCUMENTS.find((d) => d.id === id) ?? null;
}

/**
 * Generates a realistic local heuristic analysis when no Gemini API key is configured
 * and the user uploads or pastes custom text in Demo Mode.
 */
export function buildHeuristicDemoAnalysis(
  fileName: string,
  rawText: string
): DocumentAnalysis {
  const cleanText = rawText.trim();
  const lines = cleanText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const firstHeading =
    lines.find((l) => l.startsWith("#"))?.replace(/^#+\s*/, "") ||
    lines[0]?.slice(0, 70) ||
    fileName;

  const wordCount = cleanText ? cleanText.split(/\s+/).length : 0;
  const moneyMatches = cleanText.match(/\$[\d,]+(?:\.\d{2})?/g) ?? [];
  const dateMatches =
    cleanText.match(
      /\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{1,2},?\s+\d{4}\b|\b\d{4}-\d{2}-\d{2}\b/gi
    ) ?? [];

  const keyMetrics: MetricItem[] = [
    { label: "Word Count", value: `${wordCount.toLocaleString()} words` },
    {
      label: "Detected Amounts",
      value: moneyMatches.length > 0 ? moneyMatches.slice(0, 2).join(", ") : "None detected",
    },
    {
      label: "Key Dates",
      value: dateMatches.length > 0 ? dateMatches.slice(0, 2).join(", ") : "Not specified",
    },
    { label: "Analysis Engine", value: "Local Preview (Demo)" },
  ];

  const bulletLines = lines
    .filter((l) => /^[-*•\d.]/.test(l))
    .map((l) => l.replace(/^[-*•\d.)]+\s*/, ""))
    .filter((l) => l.length > 20)
    .slice(0, 3);

  const keyHighlights =
    bulletLines.length > 0
      ? bulletLines
      : lines.filter((l) => l.length > 35).slice(0, 3);

  const risksAndFlags: RiskItem[] = [];
  const lower = cleanText.toLowerCase();
  if (lower.includes("unlimited") || lower.includes("penalty") || lower.includes("late fee")) {
    risksAndFlags.push({
      title: "Financial / Scope Liability Clause Detected",
      severity: "high",
      detail:
        "Document mentions unlimited obligations, penalties, or late fees. Connect a Gemini API key for deep clause-by-clause legal reasoning.",
    });
  }
  if (lower.includes("net-45") || lower.includes("net-60") || lower.includes("termination")) {
    risksAndFlags.push({
      title: "Payment Window or Termination Term",
      severity: "medium",
      detail:
        "Extended payment terms or termination provisions were spotted in the text.",
    });
  }
  if (risksAndFlags.length === 0) {
    risksAndFlags.push({
      title: "Demo Mode Heuristic Scan",
      severity: "low",
      detail:
        "Add your GEMINI_API_KEY in Settings to unlock full semantic risk scoring and native PDF understanding via Gemini Helium.",
    });
  }

  return {
    documentTitle: firstHeading,
    documentType: fileName.endsWith(".pdf") ? "Uploaded PDF (Demo Preview)" : "Custom Text Document",
    executiveSummary:
      cleanText.slice(0, 280) + (cleanText.length > 280 ? "..." : ""),
    keyMetrics,
    keyHighlights:
      keyHighlights.length > 0
        ? keyHighlights
        : ["Document loaded in local Demo Mode. Connect Gemini API for full AI extraction."],
    risksAndFlags,
    actionItems: [
      "Review extracted figures and dates against your project requirements.",
      "Click 'API Key' in the top bar to run live Gemini Helium analysis on custom uploads.",
    ],
    suggestedQuestions: [
      "Summarize the main points of this document",
      "Are there any dates or numbers mentioned?",
      "What action items should I focus on?",
    ],
  };
}

/**
 * Answers user questions in Demo Mode using curated demo answers or keyword sentence matching.
 */
export function answerQuestionInDemoMode(params: {
  demoDocId?: string | null;
  textContent?: string;
  question: string;
}): { answer: string; citation: string } {
  const { demoDocId, textContent, question } = params;
  const qLower = question.toLowerCase();

  const demoDoc = getDemoDocumentById(demoDocId);
  if (demoDoc) {
    let bestMatch = null;
    let bestScore = 0;

    for (const entry of demoDoc.demoAnswers) {
      const score = entry.keywords.reduce(
        (acc, kw) => (qLower.includes(kw.toLowerCase()) ? acc + 1 : acc),
        0
      );
      if (score > bestScore) {
        bestScore = score;
        bestMatch = entry;
      }
    }

    if (bestMatch) {
      return { answer: bestMatch.answer, citation: bestMatch.citation };
    }
  }

  const corpus = demoDoc?.content || textContent || "";
  if (corpus.trim()) {
    const queryWords = qLower
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .split(/\s+/)
      .filter((w) => w.length > 3);

    const paragraphs = corpus
      .split(/\r?\n+/)
      .map((p) => p.trim())
      .filter((p) => p.length > 20);

    let topPara = paragraphs[0] ?? corpus.slice(0, 200);
    let topScore = -1;

    for (const para of paragraphs) {
      const pLower = para.toLowerCase();
      const score = queryWords.reduce(
        (acc, w) => (pLower.includes(w) ? acc + 1 : acc),
        0
      );
      if (score > topScore) {
        topScore = score;
        topPara = para;
      }
    }

    return {
      answer: `*(Demo Mode Preview)* Based on the loaded document, here is the most relevant section matching your question:\n\n${topPara}\n\n> Tip: Add a \`GEMINI_API_KEY\` in the top bar to enable live multi-turn reasoning with \`gemini-helium\`.`,
      citation: topPara.slice(0, 180) + (topPara.length > 180 ? "..." : ""),
    };
  }

  return {
    answer:
      "Please select a sample document on the left or upload a file first so I can answer questions about it.",
    citation: "No active document loaded",
  };
}
