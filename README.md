# 🧠 AI Resume Analyzer

A simple, production‑ready starter that analyzes **PDF resumes** and generates **actionable feedback** on clarity, tone, and **job fit** using **OpenAI** + **LangChain**. Built with **Next.js (App Router)**, **Tailwind CSS**, and optional **Firebase Storage** for file keeping.

> Minimal code. Clean UI. Ready to deploy on Vercel or Fly.io.

---

## ✨ Features
- 🚀 Upload a **PDF** resume, paste a **job description**, click **Analyze**.
- 🤖 LLM returns **scores** (clarity, tone, fit), **summary**, **improvements**, **ATS keywords**.
- 🧩 Uses **LangChain** with `ChatOpenAI` for a structured JSON output.
- 📦 Optional: save originals to **Firebase Storage** (server‑side, via `firebase-admin`).

---

## 🧰 Stack
- **Frontend/UI**: Next.js 14 (App Router) + Tailwind CSS
- **Server**: Next.js API Route (Node runtime)
- **AI**: OpenAI via LangChain (`@langchain/openai` + `@langchain/core`)
- **PDF parsing**: `pdf-parse`
- **Optional storage**: `firebase-admin` (Storage)
  
---

## 🗂️ Project Structure
```
ai-resume-analyzer/
├─ app/
│  ├─ api/
│  │  └─ analyze/route.ts     # PDF → text → LLM → JSON response
│  ├─ layout.tsx              # Base layout + Tailwind globals
│  └─ page.tsx                # UI: upload, textarea, results
├─ lib/
│  ├─ openai.ts               # ChatOpenAI init
│  ├─ prompt.ts               # LangChain prompt template
│  └─ firebaseAdmin.ts        # Optional Firebase Admin init
├─ public/
├─ styles/
│  └─ globals.css             # Tailwind base styles
├─ .env.example               # Environment variables
├─ package.json
├─ postcss.config.mjs
├─ tailwind.config.ts
├─ tsconfig.json
└─ next.config.mjs
```

---

## ⚙️ Setup

1) **Install**
```bash
pnpm install
# or
npm install
```

2) **Environment**
Create `.env.local` from the example:
```bash
cp .env.example .env.local
```
Fill these values:
```ini
# OpenAI (required)
OPENAI_API_KEY=sk-...

# Optional Firebase (only if you want to store PDFs)
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=service-account@your-project-id.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
```

3) **Run Dev**
```bash
pnpm dev
# or
npm run dev
```
Visit http://localhost:3000

---

## 🚢 Deploy
- **Vercel**: default Next.js build; set env vars in Project → Settings → Environment Variables.
- **Fly.io / Docker**: works out of the box; ensure `OPENAI_API_KEY` is set and you use Node runtime.

---

## 🔒 Notes
- The `/api/analyze` route runs on **Node.js runtime** (not edge) to support `pdf-parse` and Firebase Admin.
- No user data is logged by default; add your own observability as needed.

---

## 🧪 Example Prompt (internals)
We ask the model to return a **strict JSON** with: `scores`, `summary`, `improvements`, `ats_keywords`. See `lib/prompt.ts`.

---

## 📄 License
MIT
