import { Sparkles, BookOpen, Eye } from 'lucide-react'

/**
 * ATTEMPT_CONFIG
 * One entry per attempt. Prompt functions receive the Wikipedia extract.
 */
export const ATTEMPT_CONFIG = [
  {
    index:       0,
    attempt:     1,
    label:       'Riddle',
    description: 'An enigmatic riddle — the answer hides within',
    icon:        Sparkles,
    accentColor: 'var(--color-gold)',
    buildPrompt: (extract) => `
You are a scholarly riddlemaster. Using only the facts in the passage below, write an educational riddle about the subject.

Rules:
- Never name the article's subject, title, or any direct synonym for it.
- Write in second or third person — do not say "I am".
- End your riddle with exactly: "What am I?"
- Keep it to 4–6 sentences. Atmospheric and intriguing.

Passage:
${extract}

Riddle:`.trim(),
  },
  {
    index:       1,
    attempt:     2,
    label:       'Chronicle',
    description: 'A rich historical and contextual account',
    icon:        BookOpen,
    accentColor: 'var(--color-blue-accent)',
    buildPrompt: (extract) => `
You are a scholarly historian with a gift for evocative prose. Using only the facts in the passage below, write a 3–4 paragraph historical and contextual account of the subject.

Rules:
- Do NOT name the subject directly — refer to it with pronouns or descriptive phrases only.
- Scholarly but readable tone. Think: a well-written encyclopaedia entry read aloud.
- Include historical context, significance, and any interesting connections.
- No headers, no bullet points — flowing prose only.

Passage:
${extract}

Chronicle:`.trim(),
  },
  {
    index:       2,
    attempt:     3,
    label:       'Revelation',
    description: 'The full story — nothing held back',
    icon:        Eye,
    accentColor: 'var(--color-purple-accent)',
    buildPrompt: (extract) => `
You are an engaging educator. Using the passage below, write a clear and memorable educational summary of the subject.

Rules:
- You MAY now name the subject.
- Aim to teach one thing the reader is unlikely to already know.
- 2–3 paragraphs. Conversational but substantive.
- End with a single sentence that makes the reader think.

Passage:
${extract}

Summary:`.trim(),
  },
]
