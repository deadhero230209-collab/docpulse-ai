export type RiskLevel = "low" | "medium" | "high";

export interface RiskItem {
  title: string;
  severity: RiskLevel;
  detail: string;
  quote?: string;
}

export interface MetricItem {
  label: string;
  value: string;
}

export interface DocumentAnalysis {
  documentTitle: string;
  documentType: string;
  executiveSummary: string;
  keyMetrics: MetricItem[];
  keyHighlights: string[];
  risksAndFlags: RiskItem[];
  actionItems: string[];
  suggestedQuestions: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  citation?: string;
  mode?: "gemini" | "demo";
  timestamp: string;
}

export interface DemoQAEntry {
  keywords: string[];
  answer: string;
  citation: string;
}

export interface DemoDocument {
  id: string;
  name: string;
  fileName: string;
  category: string;
  badge: string;
  content: string;
  precomputedAnalysis: DocumentAnalysis;
  demoAnswers: DemoQAEntry[];
}
