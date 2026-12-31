import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  DEMO_DOCUMENTS,
  answerQuestionInDemoMode,
  buildHeuristicDemoAnalysis,
  getDemoDocumentById,
} from "../src/lib/demo-documents.ts";

describe("DocPulse AI — Demo & Heuristic Engine", () => {
  it("provides 3 complete pre-analyzed sample documents", () => {
    assert.equal(DEMO_DOCUMENTS.length, 3);
    for (const doc of DEMO_DOCUMENTS) {
      assert.ok(doc.precomputedAnalysis.documentTitle.length > 5);
      assert.ok(doc.precomputedAnalysis.keyMetrics.length >= 3);
      assert.ok(doc.precomputedAnalysis.risksAndFlags.length >= 1);
      assert.ok(doc.precomputedAnalysis.suggestedQuestions.length >= 3);
    }
  });

  it("looks up demo document by id safely", () => {
    const msa = getDemoDocumentById("freelance-msa");
    assert.ok(msa);
    assert.equal(msa.fileName, "Northstar_Freelance_MSA_2026.md");
    assert.equal(getDemoDocumentById("non-existent"), null);
  });

  it("extracts amounts, dates, and high-risk flags in heuristic demo analysis", () => {
    const customContract = `# Vendor Agreement
Effective October 12, 2026. Total retainer: $3,500.00.
- Contractor must deliver unlimited revisions on Net-45 payment terms.
- Late fee applies after grace period.`;

    const result = buildHeuristicDemoAnalysis("Vendor.md", customContract);
    assert.equal(result.documentTitle, "Vendor Agreement");
    assert.ok(
      result.keyMetrics.some((m) => m.value.includes("$3,500.00")),
      "Should detect dollar amount"
    );
    assert.ok(
      result.keyMetrics.some((m) => m.value.includes("October 12, 2026")),
      "Should detect date"
    );
    assert.ok(
      result.risksAndFlags.some((r) => r.severity === "high"),
      "Should flag unlimited / late fee clause as high severity"
    );
  });

  it("returns cited answers for both sample docs and custom text in Demo Mode", () => {
    const sampleReply = answerQuestionInDemoMode({
      demoDocId: "freelance-msa",
      question: "What are the biggest financial risks?",
    });
    assert.ok(sampleReply.answer.includes("Unlimited Revisions"));
    assert.ok(sampleReply.citation.includes("Section 3"));

    const customReply = answerQuestionInDemoMode({
      textContent:
        "Overview paragraph.\n\nRefund Policy: Customers may request a full refund within 14 business days of purchase.",
      question: "How many days is the refund policy?",
    });
    assert.ok(customReply.answer.includes("14 business days"));
    assert.ok(customReply.citation.includes("Refund Policy"));
  });
});
