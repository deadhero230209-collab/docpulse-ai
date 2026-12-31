import {
  buildHeuristicDemoAnalysis,
  getDemoDocumentById,
} from "../../../lib/demo-documents.ts";
import { analyzeDocumentWithGemini } from "../../../lib/gemini.ts";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      demoDocId?: string;
      fileName?: string;
      textContent?: string;
      pdfBase64?: string;
      apiKey?: string;
    };

    const resolvedKey = (body.apiKey || process.env.GEMINI_API_KEY || "").trim();
    const demoDoc = getDemoDocumentById(body.demoDocId);

    // If a pre-built demo document is selected and no live API key is forced, return instant precomputed analysis
    if (demoDoc && !resolvedKey) {
      return Response.json({
        mode: "demo",
        analysis: demoDoc.precomputedAnalysis,
        interactionId: "",
      });
    }

    const fileName = body.fileName || demoDoc?.fileName || "Document.txt";
    const textContent = body.textContent ?? demoDoc?.content ?? "";
    const pdfBase64 = body.pdfBase64;

    if (!textContent.trim() && !pdfBase64) {
      return Response.json(
        { error: "Please provide document text or upload a PDF/TXT/MD file." },
        { status: 400 }
      );
    }

    if (!resolvedKey) {
      if (pdfBase64 && !textContent.trim()) {
        return Response.json({
          mode: "demo",
          analysis: buildHeuristicDemoAnalysis(
            fileName,
            `Uploaded PDF file (${fileName}). Add your GEMINI_API_KEY in Settings to perform live multimodal PDF extraction with Gemini Helium.`
          ),
          interactionId: "",
        });
      }

      return Response.json({
        mode: "demo",
        analysis: buildHeuristicDemoAnalysis(fileName, textContent),
        interactionId: "",
      });
    }

    const result = await analyzeDocumentWithGemini({
      apiKey: resolvedKey,
      fileName,
      textContent,
      pdfBase64,
    });

    return Response.json({
      mode: "gemini",
      analysis: result.analysis,
      interactionId: result.interactionId,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected error analyzing document.";
    return Response.json({ error: message }, { status: 500 });
  }
}
