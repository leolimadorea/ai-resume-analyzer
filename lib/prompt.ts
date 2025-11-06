import { PromptTemplate } from '@langchain/core/prompts'

export const analysisPrompt = PromptTemplate.fromTemplate(`
You are an expert resume reviewer and recruiter. You will receive a RESUME_TEXT and a JOB_DESCRIPTION.
Return a STRICT JSON object ONLY, with keys: scores, summary, improvements, ats_keywords.
- scores.clarity: integer 1-10
- scores.tone: integer 1-10
- scores.job_fit: integer 1-10
- summary: 3-5 sentences summarizing strengths and risks
- improvements: 5-8 concise bullet points (phrases), no numbering
- ats_keywords: 8-15 comma-separated keywords tailored to the job

RESUME_TEXT:
{resume}

JOB_DESCRIPTION:
{job}

Respond with JSON only, no markdown, no commentary.
`)
