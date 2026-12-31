import {
  answerQuestionInDemoMode,
  getDemoDocumentById,
} from "../../../lib/demo-documents.ts";
import { askDocumentWithGemini } from "../../../lib/gemini.ts";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      question?: string;
      previousInteractionId?: string;
      demoDocId?: string;
      textContent?: string;
      pdfBase64?: string;
      apiKey?: string;
    };

    const question = (body.question || "").trim();
    if (!question) {
      return Response.json(
        { error: "Question cannot be empty." },
        { status: 400 }
      );
    }

    const resolvedKey = (body.apiKey || process.env.GEMINI_API_KEY || "").trim();
    const demoDoc = getDemoDocumentById(body.demoDocId);
    const textContent = body.textContent ?? demoDoc?.content ?? "";

    if (!resolvedKey) {
      const demoReply = answerQuestionInDemoMode({
        demoDocId: body.demoDocId,
        textContent,
        question,
      });

      return Response.json({
        mode: "demo",
        answer: demoReply.answer,
        citation: demoReply.citation,
        interactionId: "",
      });
    }

    const liveReply = await askDocumentWithGemini({
      apiKey: resolvedKey,
      question,
      previousInteractionId: body.previousInteractionId || undefined,
      textContent,
      pdfBase64: body.pdfBase64,
    });

    return Response.json({
      mode: "gemini",
      answer: liveReply.answer,
      citation: liveReply.citation,
      interactionId: liveReply.interactionId,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to generate answer.";
    return Response.json({ error: message }, { status: 500 });
  }
}
