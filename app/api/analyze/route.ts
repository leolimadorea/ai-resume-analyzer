import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { getChat } from '@/lib/openai'
import { analysisPrompt } from '@/lib/prompt'
import { getFirebase } from '@/lib/firebaseAdmin'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const formSchema = z.object({
  job: z.string().min(20, 'Job description is too short.'),
})

export async function GET() {
  return NextResponse.json({ message: 'API route is working' })
}

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData()
    const file = form.get('file') as File | null
    const job = (form.get('job') as string | null) ?? ''

    const parsed = formSchema.safeParse({ job })
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
    }
    if (!file) {
      return NextResponse.json({ error: 'Missing PDF file.' }, { status: 400 })
    }
    if (file.type !== 'application/pdf') {
      return NextResponse.json({ error: 'Only PDF files are supported.' }, { status: 400 })
    }

    // Read file
    const ab = await file.arrayBuffer()
    const buf = Buffer.from(ab)

    // Optional: store to Firebase
    const fb = getFirebase()
    if (fb) {
      try {
        const bucket = fb.storage().bucket()
        const fname = `uploads/${Date.now()}-${file.name.replace(/[^a-z0-9._-]/gi, '_')}`
        const gfile = bucket.file(fname)
        await gfile.save(buf, { contentType: 'application/pdf', resumable: false })
      } catch (e) {
        // storage is optional; ignore errors
        console.warn('Firebase upload skipped:', e)
      }
    }

    // Extract text (dynamic import from wrapper to bypass index.js debug code)
    const pdfParseModule = await import('@/lib/pdfParse')
    const pdfParse = pdfParseModule.default || pdfParseModule
    const data = await pdfParse(buf)
    const resumeText = data.text?.slice(0, 30000) || '' // safeguard

    // LangChain call
    const chat = getChat()
    const prompt = await analysisPrompt.format({ resume: resumeText, job })
    const res = await chat.invoke(prompt)

    // Try to parse JSON; if invalid, wrap into fallback
    let payload: any
    try {
      payload = JSON.parse(res.content as string)
    } catch {
      payload = {
        scores: { clarity: 5, tone: 5, job_fit: 5 },
        summary: String(res.content).slice(0, 800),
        improvements: ['Clarify achievements', 'Quantify impact', 'Align keywords', 'Simplify phrasing', 'Highlight tools'],
        ats_keywords: ['resume', 'ats', 'keywords']
      }
    }

    // Validate minimal shape
    const out = {
      scores: {
        clarity: Number(payload?.scores?.clarity ?? 5),
        tone: Number(payload?.scores?.tone ?? 5),
        job_fit: Number(payload?.scores?.job_fit ?? 5),
      },
      summary: String(payload?.summary ?? ''),
      improvements: Array.isArray(payload?.improvements) ? payload.improvements.slice(0, 10) : [],
      ats_keywords: Array.isArray(payload?.ats_keywords)
        ? payload.ats_keywords.slice(0, 20).map((k: any) => String(k))
        : String(payload?.ats_keywords ?? '')
            .split(',')
            .map((s: string) => s.trim())
            .filter(Boolean)
            .slice(0, 20),
    }

    return NextResponse.json(out)
  } catch (err: any) {
    console.error(err)
    return NextResponse.json({ error: err?.message ?? 'Internal error' }, { status: 500 })
  }
}
