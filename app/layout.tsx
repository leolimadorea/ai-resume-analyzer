import './styles.css'
import '../styles/globals.css'

export const metadata = {
  title: 'AI Resume Analyzer',
  description: 'Analyze PDF resumes with OpenAI + LangChain',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100">{children}</body>
    </html>
  )
}
