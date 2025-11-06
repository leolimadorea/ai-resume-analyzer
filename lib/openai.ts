import { ChatOpenAI } from '@langchain/openai'

export function getChat(model = 'gpt-4o-mini') {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) throw new Error('Missing OPENAI_API_KEY')
  return new ChatOpenAI({ apiKey, model, temperature: 0.2 })
}
