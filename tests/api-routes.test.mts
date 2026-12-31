import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { POST as analyzePost } from "../src/app/api/analyze/route.ts";
import { POST as chatPost } from "../src/app/api/chat/route.ts";

describe("DocPulse AI — Next.js API Route Handlers", () => {
  it("POST /api/analyze returns precomputed demo analysis when no API key is set", async () => {
    const req = new Request("http://localhost:3000/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ demoDocId: "saas-invoice" }),
    });

    const res = await analyzePost(req);
    assert.equal(res.status, 200);
    const json = (await res.json()) as {
      mode: string;
      analysis: { documentTitle: string };
    };
    assert.equal(json.mode, "demo");
    assert.ok(json.analysis.documentTitle.includes("CloudScale"));
  });

  it("POST /api/analyze returns 400 on empty payload", async () => {
    const req = new Request("http://localhost:3000/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ textContent: "   " }),
    });

    const res = await analyzePost(req);
    assert.equal(res.status, 400);
  });

  it("POST /api/chat returns cited answer for demo document", async () => {
    const req = new Request("http://localhost:3000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        demoDocId: "product-prd",
        question: "What features are excluded from v1?",
      }),
    });

    const res = await chatPost(req);
    assert.equal(res.status, 200);
    const json = (await res.json()) as {
      mode: string;
      answer: string;
      citation: string;
    };
    assert.equal(json.mode, "demo");
    assert.ok(json.answer.includes("Salesforce"));
    assert.ok(json.citation.length > 10);
  });
});
