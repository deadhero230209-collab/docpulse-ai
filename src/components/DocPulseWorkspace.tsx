"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  FileText,
  KeyRound,
  Loader2,
  MessageSquareText,
  Moon,
  Quote,
  Send,
  ShieldAlert,
  Sparkles,
  Sun,
  Upload,
  X,
} from "lucide-react";
import { DEMO_DOCUMENTS } from "@/lib/demo-documents";
import type {
  ChatMessage,
  DocumentAnalysis,
  RiskLevel,
} from "@/types/document";

const STORAGE_KEY = "docpulse_gemini_api_key";

function severityStyles(severity: RiskLevel) {
  switch (severity) {
    case "high":
      return {
        badge:
          "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30",
        card: "border-rose-500/25 bg-rose-500/[0.03]",
        label: "HIGH RISK",
      };
    case "medium":
      return {
        badge:
          "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
        card: "border-amber-500/25 bg-amber-500/[0.03]",
        label: "MEDIUM",
      };
    default:
      return {
        badge:
          "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
        card: "border-emerald-500/25 bg-emerald-500/[0.03]",
        label: "LOW / INFO",
      };
  }
}

export default function DocPulseWorkspace() {
  const initialDemo = DEMO_DOCUMENTS[0];

  const [darkMode, setDarkMode] = useState(true);
  const [apiKey, setApiKey] = useState("");
  const [keyDraft, setKeyDraft] = useState("");
  const [isKeyModalOpen, setIsKeyModalOpen] = useState(false);

  // Active document state
  const [selectedDemoId, setSelectedDemoId] = useState<string | null>(
    initialDemo.id
  );
  const [activeFileName, setActiveFileName] = useState(initialDemo.fileName);
  const [rawText, setRawText] = useState(initialDemo.content);
  const [pdfBase64, setPdfBase64] = useState<string | undefined>(undefined);
  const [showRawPreview, setShowRawPreview] = useState(false);

  // Custom paste state
  const [showPasteBox, setShowPasteBox] = useState(false);
  const [pasteTitle, setPasteTitle] = useState("");
  const [pasteContent, setPasteContent] = useState("");

  // Analysis & Chat state
  const [analysis, setAnalysis] = useState<DocumentAnalysis>(
    initialDemo.precomputedAnalysis
  );
  const [activeMode, setActiveMode] = useState<"demo" | "gemini">("demo");
  const [interactionId, setInteractionId] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [checkedActions, setCheckedActions] = useState<Record<number, boolean>>(
    {}
  );

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-1",
      role: "assistant",
      content:
        "Document analyzed! Review the extracted metrics and flagged clauses above, or ask me any specific question about this document.",
      mode: "demo",
      timestamp: "Just now",
    },
  ]);
  const [questionInput, setQuestionInput] = useState("");
  const [isAsking, setIsAsking] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) || "";
    if (saved) {
      setApiKey(saved);
      setKeyDraft(saved);
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isAsking]);

  async function runAnalysis(params: {
    demoDocId?: string | null;
    fileName: string;
    textContent?: string;
    pdfData?: string;
    overrideKey?: string;
  }) {
    setIsAnalyzing(true);
    setErrorBanner(null);
    setCheckedActions({});

    try {
      const keyToUse =
        params.overrideKey !== undefined ? params.overrideKey : apiKey;

      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          demoDocId: params.demoDocId ?? undefined,
          fileName: params.fileName,
          textContent: params.textContent,
          pdfBase64: params.pdfData,
          apiKey: keyToUse || undefined,
        }),
      });

      const data = (await res.json()) as {
        mode?: "demo" | "gemini";
        analysis?: DocumentAnalysis;
        interactionId?: string;
        error?: string;
      };

      if (!res.ok || !data.analysis) {
        throw new Error(data.error || "Failed to analyze document.");
      }

      setAnalysis(data.analysis);
      setActiveMode(data.mode || "demo");
      setInteractionId(data.interactionId || "");
      setMessages([
        {
          id: `welcome-${Date.now()}`,
          role: "assistant",
          content: `Finished analyzing **${data.analysis.documentTitle}**. Ask any follow-up question below or click a suggested prompt.`,
          mode: data.mode || "demo",
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    } catch (err) {
      setErrorBanner(
        err instanceof Error ? err.message : "Could not analyze document."
      );
    } finally {
      setIsAnalyzing(false);
    }
  }

  function handleSelectDemo(demoId: string) {
    const found = DEMO_DOCUMENTS.find((d) => d.id === demoId);
    if (!found) return;

    setSelectedDemoId(found.id);
    setActiveFileName(found.fileName);
    setRawText(found.content);
    setPdfBase64(undefined);
    setShowPasteBox(false);

    if (!apiKey) {
      // Instant zero-latency switch in Demo Mode
      setAnalysis(found.precomputedAnalysis);
      setActiveMode("demo");
      setInteractionId("");
      setCheckedActions({});
      setErrorBanner(null);
      setMessages([
        {
          id: `demo-${found.id}-${Date.now()}`,
          role: "assistant",
          content: `Loaded sample **${found.name}**. Click any suggested question below or type your own query!`,
          mode: "demo",
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    } else {
      void runAnalysis({
        demoDocId: found.id,
        fileName: found.fileName,
        textContent: found.content,
      });
    }
  }

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 8 * 1024 * 1024) {
      setErrorBanner("File exceeds 8 MB limit. Please choose a smaller document.");
      return;
    }

    setSelectedDemoId(null);
    setActiveFileName(file.name);
    setErrorBanner(null);

    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    if (isPdf) {
      const reader = new FileReader();
      reader.onload = () => {
        const result = String(reader.result || "");
        const base64Part = result.includes(",")
          ? result.split(",")[1]
          : result;
        setPdfBase64(base64Part);
        setRawText(
          `[Binary PDF Document: ${file.name} (${(file.size / 1024).toFixed(
            1
          )} KB)]`
        );
        void runAnalysis({
          demoDocId: null,
          fileName: file.name,
          textContent: "",
          pdfData: base64Part,
        });
      };
      reader.readAsDataURL(file);
    } else {
      const text = await file.text();
      setPdfBase64(undefined);
      setRawText(text);
      void runAnalysis({
        demoDocId: null,
        fileName: file.name,
        textContent: text,
      });
    }

    e.target.value = "";
  }

  function handlePasteAnalyze() {
    if (!pasteContent.trim()) {
      setErrorBanner("Please paste some document text before analyzing.");
      return;
    }
    const name = pasteTitle.trim() || "Pasted_Document.txt";
    setSelectedDemoId(null);
    setActiveFileName(name);
    setPdfBase64(undefined);
    setRawText(pasteContent);
    setShowPasteBox(false);

    void runAnalysis({
      demoDocId: null,
      fileName: name,
      textContent: pasteContent,
    });
  }

  async function handleAskQuestion(customQuestion?: string) {
    const q = (customQuestion ?? questionInput).trim();
    if (!q || isAsking) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: q,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customQuestion) setQuestionInput("");
    setIsAsking(true);
    setErrorBanner(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: q,
          previousInteractionId: interactionId || undefined,
          demoDocId: selectedDemoId || undefined,
          textContent: pdfBase64 ? undefined : rawText,
          pdfBase64,
          apiKey: apiKey || undefined,
        }),
      });

      const data = (await res.json()) as {
        mode?: "demo" | "gemini";
        answer?: string;
        citation?: string;
        interactionId?: string;
        error?: string;
      };

      if (!res.ok || !data.answer) {
        throw new Error(data.error || "Failed to get answer.");
      }

      if (data.interactionId) {
        setInteractionId(data.interactionId);
      }

      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: data.answer,
        citation: data.citation,
        mode: data.mode || activeMode,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setErrorBanner(
        err instanceof Error ? err.message : "Chat request failed."
      );
    } finally {
      setIsAsking(false);
    }
  }

  function handleSaveApiKey() {
    const trimmed = keyDraft.trim();
    setApiKey(trimmed);
    if (trimmed) {
      window.localStorage.setItem(STORAGE_KEY, trimmed);
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
    setIsKeyModalOpen(false);

    void runAnalysis({
      demoDocId: selectedDemoId,
      fileName: activeFileName,
      textContent: pdfBase64 ? "" : rawText,
      pdfData: pdfBase64,
      overrideKey: trimmed,
    });
  }

  function handleExportMarkdown() {
    const md = [
      `# DocPulse AI — Analysis Report`,
      `**Document:** ${analysis.documentTitle} (\`${activeFileName}\`)`,
      `**Classification:** ${analysis.documentType}`,
      `**Engine:** ${activeMode === "gemini" ? "Google Gemini Helium" : "DocPulse Demo Preview"}`,
      ``,
      `## Executive Summary`,
      analysis.executiveSummary,
      ``,
      `## Key Metrics`,
      ...analysis.keyMetrics.map((m) => `- **${m.label}:** ${m.value}`),
      ``,
      `## Flagged Risks & Clauses`,
      ...analysis.risksAndFlags.map(
        (r) =>
          `- **[${r.severity.toUpperCase()}] ${r.title}:** ${r.detail}${
            r.quote ? `\n  > "${r.quote}"` : ""
          }`
      ),
      ``,
      `## Key Highlights`,
      ...analysis.keyHighlights.map((h) => `- ${h}`),
      ``,
      `## Recommended Action Items`,
      ...analysis.actionItems.map(
        (a, idx) => `- [${checkedActions[idx] ? "x" : " "}] ${a}`
      ),
    ].join("\n");

    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${activeFileName.replace(/\.[^.]+$/, "")}_Analysis_Report.md`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-slate-950/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-sm shadow-emerald-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-base tracking-tight">
                  DocPulse AI
                </span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                  Gemini Helium
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
                Contract, Invoice &amp; Spec Intelligence Workspace
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Engine Status Pill */}
            <div
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                apiKey || activeMode === "gemini"
                  ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30"
                  : "bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/30"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  apiKey || activeMode === "gemini"
                    ? "bg-emerald-500 animate-pulse"
                    : "bg-indigo-500"
                }`}
              />
              {apiKey || activeMode === "gemini" ? "Live Gemini AI" : "Demo Mode"}
            </div>

            {/* Export Markdown Button */}
            <button
              onClick={handleExportMarkdown}
              title="Download Markdown Summary Report"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition"
            >
              <Download className="w-3.5 h-3.5 text-emerald-500" />
              <span className="hidden md:inline">Export Report</span>
            </button>

            {/* API Key Button */}
            <button
              onClick={() => {
                setKeyDraft(apiKey);
                setIsKeyModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition"
            >
              <KeyRound className="w-3.5 h-3.5 text-amber-500" />
              <span>{apiKey ? "Key Active" : "API Key"}</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode((d) => !d)}
              aria-label="Toggle color theme"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition"
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-600" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Error Banner */}
      {errorBanner && (
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 pt-4">
          <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 text-sm">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{errorBanner}</span>
            </div>
            <button
              onClick={() => setErrorBanner(null)}
              className="p-1 hover:bg-rose-500/15 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Workspace Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT SIDEBAR: Upload + Sample Documents + Source Viewer */}
        <aside className="lg:col-span-4 space-y-5">
          {/* Upload Card */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Document Source
              </h2>
              <button
                onClick={() => setShowPasteBox((v) => !v)}
                className="text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                {showPasteBox ? "Close Paste" : "+ Paste Text"}
              </button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.txt,.md,.csv,.json"
              onChange={handleFileUpload}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isAnalyzing}
              className="w-full group rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-emerald-500/60 dark:hover:border-emerald-500/60 bg-slate-50/60 dark:bg-slate-950/40 p-5 text-center transition flex flex-col items-center gap-2"
            >
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center group-hover:scale-105 transition">
                <Upload className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-medium">
                  Upload PDF, Markdown, CSV, or TXT
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Up to 8 MB &bull; Native multimodal PDF support
                </p>
              </div>
            </button>

            {/* Paste Custom Text Drawer */}
            {showPasteBox && (
              <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
                <input
                  type="text"
                  value={pasteTitle}
                  onChange={(e) => setPasteTitle(e.target.value)}
                  placeholder="Document title (e.g. Client_Agreement.txt)"
                  className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                />
                <textarea
                  rows={5}
                  value={pasteContent}
                  onChange={(e) => setPasteContent(e.target.value)}
                  placeholder="Paste contract clauses, invoice lines, or meeting notes here..."
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                />
                <button
                  onClick={handlePasteAnalyze}
                  disabled={isAnalyzing}
                  className="w-full py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
                >
                  Analyze Pasted Text
                </button>
              </div>
            )}
          </div>

          {/* Sample Documents Card */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Interactive Demo Samples
              </h2>
              <span className="text-[11px] text-slate-400">1-click test</span>
            </div>

            <div className="space-y-2">
              {DEMO_DOCUMENTS.map((doc) => {
                const isSelected = selectedDemoId === doc.id;
                return (
                  <button
                    key={doc.id}
                    onClick={() => handleSelectDemo(doc.id)}
                    disabled={isAnalyzing}
                    className={`w-full text-left p-3 rounded-xl border transition flex items-start justify-between gap-2 ${
                      isSelected
                        ? "border-emerald-500 bg-emerald-500/[0.07] shadow-sm"
                        : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/40 dark:bg-slate-950/30"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <FileText
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isSelected
                              ? "text-emerald-500"
                              : "text-slate-400"
                          }`}
                        />
                        <p className="text-xs font-semibold truncate">
                          {doc.name}
                        </p>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {doc.category}
                      </p>
                    </div>
                    <span className="shrink-0 px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {doc.badge}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Raw Source Viewer */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4 shadow-sm">
            <button
              onClick={() => setShowRawPreview((v) => !v)}
              className="w-full flex items-center justify-between text-left"
            >
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Source Text Inspector
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 truncate mt-0.5">
                  {activeFileName}
                </p>
              </div>
              {showRawPreview ? (
                <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
              )}
            </button>

            {showRawPreview && (
              <pre className="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] leading-relaxed font-mono text-slate-700 dark:text-slate-300 max-h-72 overflow-y-auto whitespace-pre-wrap">
                {rawText}
              </pre>
            )}
          </div>
        </aside>

        {/* RIGHT MAIN WORKSPACE: Analysis Dashboard + Cited Q&A Chat */}
        <section className="lg:col-span-8 space-y-6">
          {/* Executive Summary + KPI Metrics */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-5 sm:p-6 shadow-sm relative overflow-hidden">
            {isAnalyzing && (
              <div className="absolute inset-0 z-10 bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center gap-2">
                <Loader2 className="w-7 h-7 text-emerald-500 animate-spin" />
                <p className="text-sm font-medium">
                  Analyzing document structure &amp; clauses...
                </p>
              </div>
            )}

            <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
              <div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                  {analysis.documentType}
                </span>
                <h1 className="text-lg sm:text-xl font-bold mt-1.5 tracking-tight">
                  {analysis.documentTitle}
                </h1>
              </div>
              <span className="text-xs font-mono text-slate-400">
                {activeFileName}
              </span>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {analysis.executiveSummary}
            </p>

            {/* 4 Key Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
              {analysis.keyMetrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-3"
                >
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
                    {metric.label}
                  </p>
                  <p className="text-sm font-bold mt-1 text-slate-900 dark:text-white truncate">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Risks & Action Items Split Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Risks & Flags */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-5 shadow-sm flex flex-col">
              <div className="flex items-center gap-2 mb-3.5">
                <ShieldAlert className="w-4 h-4 text-rose-500" />
                <h2 className="text-sm font-bold">Risks &amp; Flagged Clauses</h2>
              </div>

              <div className="space-y-3 flex-1">
                {analysis.risksAndFlags.map((risk, idx) => {
                  const st = severityStyles(risk.severity);
                  return (
                    <div
                      key={idx}
                      className={`rounded-xl border p-3.5 ${st.card}`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-bold">{risk.title}</span>
                        <span
                          className={`shrink-0 px-2 py-0.5 rounded text-[10px] font-bold border ${st.badge}`}
                        >
                          {st.label}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {risk.detail}
                      </p>
                      {risk.quote && (
                        <div className="mt-2 pl-2.5 border-l-2 border-slate-300 dark:border-slate-700 text-[11px] italic text-slate-500 dark:text-slate-400">
                          &ldquo;{risk.quote}&rdquo;
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Key Highlights & Interactive Action Checklist */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-5 shadow-sm space-y-5">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-emerald-500" />
                  <h2 className="text-sm font-bold">Key Highlights</h2>
                </div>
                <ul className="space-y-2">
                  {analysis.keyHighlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed flex items-start gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-500" />
                    <h2 className="text-sm font-bold">Recommended Next Steps</h2>
                  </div>
                  <span className="text-[11px] text-slate-400">Checklist</span>
                </div>
                <div className="space-y-2">
                  {analysis.actionItems.map((action, idx) => {
                    const done = Boolean(checkedActions[idx]);
                    return (
                      <label
                        key={idx}
                        className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition"
                      >
                        <input
                          type="checkbox"
                          checked={done}
                          onChange={() =>
                            setCheckedActions((prev) => ({
                              ...prev,
                              [idx]: !prev[idx],
                            }))
                          }
                          className="mt-0.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                        />
                        <span
                          className={`text-xs leading-relaxed ${
                            done
                              ? "line-through text-slate-400"
                              : "text-slate-700 dark:text-slate-200"
                          }`}
                        >
                          {action}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Document Q&A Chat Panel */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 shadow-sm flex flex-col overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquareText className="w-4 h-4 text-emerald-500" />
                <h2 className="text-sm font-bold">Cited Document Q&amp;A</h2>
              </div>
              <span className="text-[11px] text-slate-400">
                Answers grounded with verbatim citations
              </span>
            </div>

            {/* Suggested Prompt Chips */}
            <div className="px-5 py-2.5 bg-slate-50/70 dark:bg-slate-950/40 border-b border-slate-200/70 dark:border-slate-800/70 flex flex-wrap gap-1.5">
              {analysis.suggestedQuestions.map((sq, idx) => (
                <button
                  key={idx}
                  onClick={() => void handleAskQuestion(sq)}
                  disabled={isAsking}
                  className="text-left text-[11px] px-2.5 py-1 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-emerald-500/60 dark:hover:border-emerald-500/60 text-slate-600 dark:text-slate-300 transition"
                >
                  {sq}
                </button>
              ))}
            </div>

            {/* Messages Container */}
            <div className="p-5 space-y-4 max-h-96 overflow-y-auto">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-emerald-600 text-white rounded-br-sm"
                        : "bg-slate-100 dark:bg-slate-800/90 text-slate-800 dark:text-slate-100 rounded-bl-sm border border-slate-200/70 dark:border-slate-700/70"
                    }`}
                  >
                    <div className="whitespace-pre-line">{msg.content}</div>

                    {msg.citation && (
                      <div className="mt-2.5 pt-2 border-t border-slate-200/80 dark:border-slate-700/80 flex items-start gap-1.5 text-[11px] text-slate-500 dark:text-slate-300">
                        <Quote className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="italic">{msg.citation}</span>
                      </div>
                    )}
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1 px-1">
                    {msg.role === "user" ? "You" : "DocPulse AI"} &bull;{" "}
                    {msg.timestamp}
                  </span>
                </div>
              ))}

              {isAsking && (
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-500" />
                  <span>Checking document clauses...</span>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Chat Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleAskQuestion();
              }}
              className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 flex items-center gap-2"
            >
              <input
                type="text"
                value={questionInput}
                onChange={(e) => setQuestionInput(e.target.value)}
                placeholder="Ask about clauses, payment dates, penalties, or deliverables..."
                className="flex-1 px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
              />
              <button
                type="submit"
                disabled={isAsking || !questionInput.trim()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs sm:text-sm font-semibold transition"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Ask</span>
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* API Key Modal */}
      {isKeyModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-amber-500" />
                <h3 className="font-bold text-base">
                  Google Gemini API Configuration
                </h3>
              </div>
              <button
                onClick={() => setIsKeyModalOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
              DocPulse AI works out-of-the-box in{" "}
              <strong>Interactive Demo Mode</strong>. To run live{" "}
              <code>gemini-helium</code> analysis and multi-turn PDF Q&amp;A on
              your own files, enter a Gemini API key below (stored only in your
              browser&apos;s localStorage) or set <code>GEMINI_API_KEY</code> in{" "}
              <code>.env.local</code>.
            </p>

            <input
              type="password"
              value={keyDraft}
              onChange={(e) => setKeyDraft(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 mb-4"
            />

            <div className="flex items-center justify-end gap-2">
              {apiKey && (
                <button
                  type="button"
                  onClick={() => {
                    setKeyDraft("");
                    setApiKey("");
                    window.localStorage.removeItem(STORAGE_KEY);
                    setIsKeyModalOpen(false);
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-rose-600 hover:bg-rose-500/10 transition mr-auto"
                >
                  Reset to Demo Mode
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsKeyModalOpen(false)}
                className="px-3.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveApiKey}
                className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition"
              >
                Save &amp; Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
