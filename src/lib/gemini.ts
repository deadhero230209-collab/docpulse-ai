import { GoogleGenAI } from "@google/genai";
import type { DocumentAnalysis } from "../types/document.ts";

const MODEL_ID = "gemini-helium";

const ANALYSIS_SCHEMA = {
  type: "object",
  properties: {
    documentTitle: {
      type: "string",
      description: "Concise, clear title of the document.",
    },
    documentType: {
      type: "string",
      description: "Short classification, e.g., Legal Contract, Invoice, Product Spec, Report.",
    },
    executiveSummary: {
      type: "string",
      description: "2-3 sentence executive summary highlighting purpose, value, and key takeaways.",
    },
    keyMetrics: {
      type: "array",
      description: "Up to 4 high-signal facts such as dollar amounts, dates, timelines, or SLAs.",
      items: {
        type: "object",
        properties: {
          label: { type: "string" },
          value: { type: "string" },
        },
        required: ["label", "value"],
      },
    },
    keyHighlights: {
      type: "array",
      description: "3-4 concise bullet highlights from the document.",
      items: { type: "string" },
    },
    risksAndFlags: {
      type: "array",
      description: "1-4 risks, red flags, missing details, or obligations to watch closely.",
      items: {
        type: "object",
        properties: {
          title: { type: "string" },
          severity: { type: "string", enum: ["low", "medium", "high"] },
          detail: { type: "string" },
          quote: {
            type: "string",
            description: "Exact short quote from the document supporting this flag, if available.",
          },
        },
        required: ["title", "severity", "detail"],
      },
    },
    actionItems: {
      type: "array",
      description: "3 concrete recommended next steps for the reader.",
      items: { type: "string" },
    },
    suggestedQuestions: {
      type: "array",
      description: "3 natural follow-up questions the user might ask about this document.",
      items: { type: "string" },
    },
  },
  required: [
    "documentTitle",
    "documentType",
    "executiveSummary",
    "keyMetrics",
    "keyHighlights",
    "risksAndFlags",
    "actionItems",
    "suggestedQuestions",
  ],
};

const QA_SCHEMA = {
  type: "object",
  properties: {
    answer: {
      type: "string",
      description: "Clear, direct answer grounded strictly in the provided document. Markdown allowed.",
    },
    citation: {
      type: "string",
      description: "Short verbatim quote or section reference from the document supporting the answer.",
    },
  },
  required: ["answer", "citation"],
};

export async function analyzeDocumentWithGemini(params: {
  apiKey: string;
  fileName: string;
  textContent?: string;
  pdfBase64?: string;
}): Promise<{ analysis: DocumentAnalysis; interactionId: string }> {
  const { apiKey, fileName, textContent, pdfBase64 } = params;
  const ai = new GoogleGenAI({ apiKey });

  const prompt = `Analyze the attached document ("${fileName}") thoroughly as an expert business, legal, and technical analyst. Extract accurate figures, dates, risks, verbatim quotes, and practical next steps.`;

  const input = pdfBase64
    ? [
        { type: "text" as const, text: prompt },
        {
          type: "document" as const,
          data: pdfBase64,
          mime_type: "application/pdf" as const,
        },
      ]
    : [
        {
          type: "text" as const,
          text: `${prompt}\n\n--- DOCUMENT CONTENT ---\n${textContent ?? ""}`,
        },
      ];

  const interaction = await ai.interactions.create({
    model: MODEL_ID,
    system_instruction:
      "You are DocPulse AI, a precise document intelligence analyst. Ground every claim, figure, and quote strictly in the supplied document.",
    input,
    response_format: {
      type: "text",
      mime_type: "application/json",
      schema: ANALYSIS_SCHEMA,
    },
  });

  const rawJson = interaction.output_text ?? "{}";
  const analysis = JSON.parse(rawJson) as DocumentAnalysis;

  return {
    analysis,
    interactionId: interaction.id ?? "",
  };
}

export async function askDocumentWithGemini(params: {
  apiKey: string;
  question: string;
  previousInteractionId?: string;
  textContent?: string;
  pdfBase64?: string;
}): Promise<{ answer: string; citation: string; interactionId: string }> {
  const { apiKey, question, previousInteractionId, textContent, pdfBase64 } = params;
  const ai = new GoogleGenAI({ apiKey });

  const input = previousInteractionId
    ? question
    : pdfBase64
      ? [
          {
            type: "document" as const,
            data: pdfBase64,
            mime_type: "application/pdf" as const,
          },
          {
            type: "text" as const,
            text: `Answer this question strictly based on the attached PDF document:\n${question}`,
          },
        ]
      : `Answer this question strictly based on the document below.\n\nQuestion: ${question}\n\n--- DOCUMENT CONTENT ---\n${textContent ?? ""}`;

  const interaction = await ai.interactions.create({
    model: MODEL_ID,
    system_instruction:
      "You are DocPulse AI. Give concise, accurate answers grounded only in the document. If the document does not state something, say so clearly.",
    input,
    ...(previousInteractionId
      ? { previous_interaction_id: previousInteractionId }
      : {}),
    response_format: {
      type: "text",
      mime_type: "application/json",
      schema: QA_SCHEMA,
    },
  });

  const parsed = JSON.parse(interaction.output_text ?? "{}") as {
    answer?: string;
    citation?: string;
  };

  return {
    answer: parsed.answer ?? "No answer could be generated.",
    citation: parsed.citation ?? "Document reference",
    interactionId: interaction.id ?? "",
  };
}
