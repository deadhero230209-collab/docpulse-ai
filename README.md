# DocPulse AI — Document Intelligence & Contract Q&A Workspace

Modern full-stack SaaS web application for analyzing contracts, commercial invoices, and product specs in seconds. Built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and the **Google Gemini Interactions API** (`@google/genai`, `gemini-helium`).

---

## Key Features

- **Structured Document Intelligence:** Extracts executive summaries, key financial/timeline KPIs, clause-level risk flags (`HIGH` / `MEDIUM` / `LOW`) with verbatim quotes, and an interactive action-item checklist using strict JSON Schema structured outputs.
- **Native Multimodal PDF & Text Support:** Upload `.pdf`, `.md`, `.txt`, `.csv`, or `.json` files (up to 8 MB), or paste raw contract text directly in the browser.
- **Cited Multi-Turn Document Q&A:** Ask follow-up questions grounded strictly in the active document, retaining server-side conversation state (`previous_interaction_id`) and returning verbatim source citations.
- **Zero-Friction Demo Mode:** Includes 3 pre-analyzed commercial sample documents (*Freelance MSA*, *Enterprise Cloud Invoice*, *AI Triage PRD*) plus a local heuristic preview engine so reviewers and clients can test the full UI immediately without an API key.
- **One-Click Markdown Export & Dark/Light Theme:** Download structured `.md` audit reports and toggle between dark and light workspaces.

---

## Tech Stack

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Lucide Icons
- **Backend:** Next.js Route Handlers (`/api/analyze`, `/api/chat`)
- **AI / LLM:** `@google/genai` SDK (`ai.interactions.create` with `gemini-helium`, JSON Schema `response_format`, inline base64 `document` PDF blocks)
- **Testing:** Node.js native test runner (`node --test`)

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure Gemini API Key (Optional)

DocPulse AI runs out-of-the-box in **Demo Mode**. To enable live `gemini-helium` multimodal analysis on custom uploads, either enter your key in the top-right **API Key** modal in the UI, or create `.env.local`:

```bash
cp .env.example .env.local
```

Set your key inside `.env.local`:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### 3. Start the development server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### 4. Run tests & production build

```bash
npm test
npm run typecheck
npm run build
```

---

## Project Structure

```text
docpulse-ai/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── analyze/route.ts   # Structured JSON document analysis endpoint
│   │   │   └── chat/route.ts      # Multi-turn cited Q&A endpoint
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   └── DocPulseWorkspace.tsx  # Main SaaS workspace UI
│   ├── lib/
│   │   ├── demo-documents.ts      # Pre-analyzed samples & Demo Mode engine
│   │   └── gemini.ts              # Google Gemini Interactions API client
│   └── types/
│       └── document.ts            # Shared TypeScript interfaces
└── tests/
    └── demo-documents.test.mts    # Automated unit tests
```

---

## License

MIT
