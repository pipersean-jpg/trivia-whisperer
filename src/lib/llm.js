/**
 * callLLM
 * Unified interface for Gemini, Groq, and OpenAI.
 *
 * @param {{ provider: string, apiKey: string, model?: string, prompt: string }} opts
 * @returns {Promise<string>} — plain text response
 */
export async function callLLM({ provider, apiKey, model, prompt }) {
  switch (provider) {
    case 'gemini':
      return callGemini({ apiKey, model, prompt })
    case 'groq':
      return callOpenAICompat({ apiKey, model, prompt, baseUrl: 'https://api.groq.com/openai/v1' })
    case 'openai':
      return callOpenAICompat({ apiKey, model, prompt, baseUrl: 'https://api.openai.com/v1' })
    default:
      throw new Error(`Unknown LLM provider: "${provider}"`)
  }
}

/* ─── Gemini ─────────────────────────────────────────────────────────────── */

async function callGemini({ apiKey, model = 'gemini-1.5-flash', prompt }) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.8, maxOutputTokens: 800 },
    }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(`Gemini error ${res.status}: ${err?.error?.message ?? res.statusText}`)
  }

  const data = await res.json()
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text
  if (!text) throw new Error('Empty response from Gemini')
  return text.trim()
}

/* ─── OpenAI-compatible (Groq + OpenAI) ─────────────────────────────────── */

const DEFAULTS = {
  groq:   'llama3-8b-8192',
  openai: 'gpt-4o-mini',
}

async function callOpenAICompat({ apiKey, model, prompt, baseUrl }) {
  // Derive default model from base URL if not provided
  const resolvedModel = model || (baseUrl.includes('groq') ? DEFAULTS.groq : DEFAULTS.openai)

  const res = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: resolvedModel,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.8,
      max_tokens: 800,
    }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(`LLM error ${res.status}: ${err?.error?.message ?? res.statusText}`)
  }

  const data = await res.json()
  const text = data?.choices?.[0]?.message?.content
  if (!text) throw new Error('Empty response from LLM')
  return text.trim()
}
