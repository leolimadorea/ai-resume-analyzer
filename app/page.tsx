'use client'

import React, { useState } from 'react'

type Analysis = {
  scores: { clarity: number; tone: number; job_fit: number };
  summary: string;
  improvements: string[];
  ats_keywords: string[];
}

export default function HomePage() {
  const [file, setFile] = useState<File | null>(null)
  const [job, setJob] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<Analysis | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const form = new FormData()
      if (!file) throw new Error('Please attach a PDF resume.')
      form.append('file', file)
      form.append('job', job)

      const res = await fetch('/api/analyze', { method: 'POST', body: form })
      if (!res.ok) throw new Error(await res.text())

      const data = await res.json()
      setResult(data as Analysis)
    } catch (err: any) {
      setError(err?.message ?? 'Unexpected error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">🧠 AI Resume Analyzer</h1>
      <p className="text-slate-400 mt-2">
        Upload a PDF resume and paste a job description. We’ll return clarity, tone, and job‑fit scores with concrete improvements.
      </p>

      <form className="mt-8 space-y-6" onSubmit={onSubmit}>
        <div className="rounded-2xl border border-slate-800 p-5 bg-slate-900/40">
          <label className="text-sm text-slate-300">Resume (PDF)</label>
          <input
            type="file"
            accept="application/pdf"
            className="mt-2 block w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:font-medium file:bg-indigo-600 file:text-white hover:file:bg-indigo-500"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          />
        </div>

        <div className="rounded-2xl border border-slate-800 p-5 bg-slate-900/40">
          <label className="text-sm text-slate-300">Job description (paste)</label>
          <textarea
            value={job}
            onChange={(e) => setJob(e.target.value)}
            rows={8}
            placeholder="Paste the job description here..."
            className="mt-2 w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-600"
          />
        </div>

        <button
          disabled={loading}
          className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
        >
          {loading ? 'Analyzing…' : 'Analyze Resume'}
        </button>
      </form>

      {error && (
        <div className="mt-6 rounded-xl border border-rose-900 bg-rose-950/40 p-4 text-rose-300">
          {error}
        </div>
      )}

      {result && (
        <section className="mt-10 space-y-6">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
            <h2 className="text-xl font-semibold">Scores</h2>
            <div className="mt-3 grid grid-cols-3 gap-4 text-center">
              <div className="rounded-xl bg-slate-950 border border-slate-800 p-4">
                <div className="text-3xl font-bold">{result.scores.clarity}/10</div>
                <div className="text-xs text-slate-400 mt-1">Clarity</div>
              </div>
              <div className="rounded-xl bg-slate-950 border border-slate-800 p-4">
                <div className="text-3xl font-bold">{result.scores.tone}/10</div>
                <div className="text-xs text-slate-400 mt-1">Tone</div>
              </div>
              <div className="rounded-xl bg-slate-950 border border-slate-800 p-4">
                <div className="text-3xl font-bold">{result.scores.job_fit}/10</div>
                <div className="text-xs text-slate-400 mt-1">Job Fit</div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
            <h3 className="text-lg font-semibold">Summary</h3>
            <p className="mt-2 text-slate-300 whitespace-pre-wrap">{result.summary}</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
            <h3 className="text-lg font-semibold">Improvements</h3>
            <ul className="mt-2 list-disc list-inside space-y-1 text-slate-300">
              {result.improvements.map((item, idx) => <li key={idx}>{item}</li>)}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
            <h3 className="text-lg font-semibold">Suggested ATS Keywords</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {result.ats_keywords.map((k, idx) => (
                <span key={idx} className="rounded-full border border-slate-700 bg-slate-950 px-3 py-1 text-xs">
                  {k}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
