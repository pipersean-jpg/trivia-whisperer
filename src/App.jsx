import { useState, useEffect } from 'react'
import { Settings, ChevronRight, RotateCcw, Loader2, Undo2 } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

import { useAttemptGuard } from './hooks/useAttemptGuard.js'
import { wikiSearch, wikiExtract } from './lib/wikipedia.js'
import { callLLM } from './lib/llm.js'
import { ATTEMPT_CONFIG } from './config/attempts.js'

import { WordInputs } from './components/WordInputs.jsx'
import { ProgressStepper } from './components/ProgressStepper.jsx'
import { HintCard } from './components/HintCard.jsx'
import { SettingsModal } from './components/SettingsModal.jsx'
import { AdsensePlaceholder } from './components/AdsensePlaceholder.jsx'

export default function App() {
  // ── Settings ────────────────────────────────────────────────────────────
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [settings, setSettings] = useState({
    provider: 'gemini',
    model: null,
    apiKey: '',
  })

  // ── Attempt guard ────────────────────────────────────────────────────────
  const { words, lockedIndices, warningVisible, handleWordChange, undoChange, commitWords, resetAll, attempt } =
    useAttemptGuard()

  // ── Hint state ───────────────────────────────────────────────────────────
  const [hints, setHints] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('tw_hints') || '[]')
    } catch {
      return []
    }
  })
  const [articleTitle, setArticleTitle] = useState(() => {
    try {
      return localStorage.getItem('tw_article') || null
    } catch {
      return null
    }
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    localStorage.setItem('tw_hints', JSON.stringify(hints))
  }, [hints])

  useEffect(() => {
    if (articleTitle) localStorage.setItem('tw_article', articleTitle)
    else localStorage.removeItem('tw_article')
  }, [articleTitle])

  const isComplete = hints.length === 3

  // ── Pipeline ─────────────────────────────────────────────────────────────
  const handleSummon = async () => {
    if (!settings.apiKey) {
      setSettingsOpen(true)
      return
    }

    const filledWords = words.filter(Boolean)
    if (filledWords.length < 3) {
      setError('Please enter all three words.')
      return
    }

    setLoading(true)
    setError(null)

    try {
      // 1. Wikipedia search
      const result = await wikiSearch(words)
      if (!result) throw new Error('No Wikipedia article found for these words. Try different keywords.')

      // 2. Wikipedia extract
      const extract = await wikiExtract(result.title)
      if (!extract) throw new Error('Could not retrieve Wikipedia content.')

      setArticleTitle(result.title)

      // 3. Build prompt for current attempt (0-indexed)
      const cfg = ATTEMPT_CONFIG[attempt - 1]
      const prompt = cfg.buildPrompt(extract)

      // 4. Call LLM
      const hintText = await callLLM({
        provider: settings.provider,
        apiKey: settings.apiKey,
        model: settings.model,
        prompt,
      })

      // 5. Store hint, advance attempt
      setHints((prev) => [...prev, hintText])
      commitWords()
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    resetAll()
    setHints([])
    setArticleTitle(null)
    setError(null)
    localStorage.removeItem('tw_hints')
    localStorage.removeItem('tw_article')
  }

  const canSummon = !loading && !isComplete && words.every(Boolean)

  // ── Render ───────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-8">
      {/* Sidebar ad — fixed left, visible ≥1280px */}
      <div className="fixed left-4 top-1/2 -translate-y-1/2 hidden sidebar:block z-10">
        <AdsensePlaceholder width={160} height={600} label="Sidebar Ad" />
      </div>

      {/* Main content column */}
      <div className="w-full max-w-content flex flex-col gap-8">
        {/* ── Header ── */}
        <header className="flex items-start justify-between pt-2">
          <div className="flex flex-col gap-1">
            <div
              className="font-mono text-[0.75rem] uppercase tracking-widest"
              style={{ color: 'var(--color-gold-dim)' }}
              aria-hidden="true"
            >
              ✦
            </div>
            <h1
              className="font-display font-bold leading-none"
              style={{
                fontSize: 'clamp(1.75rem, 5vw, 2.5rem)',
                color: 'var(--color-gold)',
              }}
            >
              Trivia Whisperer
            </h1>
            <p
              className="font-body italic"
              style={{
                color: 'var(--color-text-muted)',
                fontSize: '1.05rem',
              }}
            >
              Three words open the vault of knowledge
            </p>
          </div>

          <button
            onClick={() => setSettingsOpen(true)}
            className="mt-1 rounded-lg p-2 border transition-colors"
            style={{
              backgroundColor: 'var(--color-bg-2)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-muted)',
            }}
            aria-label="Open settings"
          >
            <Settings size={18} />
          </button>
        </header>

        {/* ── Progress stepper ── */}
        <ProgressStepper attempt={attempt} />

        {/* ── Input panel ── */}
        <div
          className="rounded-xl border p-5 flex flex-col gap-5"
          style={{
            backgroundColor: 'var(--color-bg-1)',
            borderColor: 'var(--color-border)',
          }}
        >
          <WordInputs
            words={words}
            lockedIndices={lockedIndices}
            warningVisible={warningVisible}
            onWordChange={handleWordChange}
            disabled={loading || isComplete}
          />

          {/* Error */}
          {error && (
            <p className="font-body text-[0.95rem]" style={{ color: 'var(--color-danger)' }} role="alert">
              {error}
            </p>
          )}

          {/* Buttons */}
          <div className="flex items-center gap-3 justify-end">
            {/* Undo word change — only on attempts 2 & 3 */}
            {attempt > 1 && !isComplete && (
              <button
                onClick={undoChange}
                disabled={loading}
                className="flex items-center gap-2 rounded-lg border px-4 py-2 font-body font-semibold text-[1rem] tracking-wide transition-all duration-150 disabled:opacity-40"
                style={{
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text-muted)',
                  background: 'transparent',
                }}
                title="Revert to previous words"
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-cyan)'
                  e.currentTarget.style.color = 'var(--color-cyan)'
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-border)'
                  e.currentTarget.style.color = 'var(--color-text-muted)'
                }}
              >
                <Undo2 size={14} aria-hidden="true" />
                Undo
              </button>
            )}

            {/* Reset */}
            <button
              onClick={handleReset}
              disabled={loading}
              className="flex items-center gap-2 rounded-lg border px-4 py-2 font-body font-semibold text-[1rem] tracking-wide transition-all duration-150 disabled:opacity-40"
              style={{
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-muted)',
                background: 'transparent',
                letterSpacing: '0.04em',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-gold)'
                e.currentTarget.style.color = 'var(--color-gold)'
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-border)'
                e.currentTarget.style.color = 'var(--color-text-muted)'
              }}
            >
              <RotateCcw size={14} aria-hidden="true" />
              Reset
            </button>

            {/* Summon Hint */}
            <button
              onClick={handleSummon}
              disabled={!canSummon}
              className="flex items-center gap-2 rounded-lg px-5 py-2 font-body font-semibold text-[1.1rem] transition-all duration-150 disabled:opacity-40"
              style={{
                background: 'linear-gradient(135deg, var(--color-gold), #B8923A)',
                color: 'var(--color-bg-0)',
                letterSpacing: '0.06em',
              }}
              onMouseOver={(e) => {
                if (!e.currentTarget.disabled) {
                  e.currentTarget.style.opacity = '0.88'
                  e.currentTarget.style.transform = 'translateY(-1px)'
                }
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.opacity = '1'
                e.currentTarget.style.transform = 'none'
              }}
            >
              {loading ? (
                <Loader2 size={16} className="animate-spin" aria-hidden="true" />
              ) : (
                <span aria-hidden="true">✦</span>
              )}
              {loading ? 'Summoning…' : 'Summon Hint'}
              {!loading && <ChevronRight size={16} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* ── Loading shimmer ── */}
        {loading && (
          <div className="flex flex-col gap-3" aria-live="polite" aria-label="Loading hint">
            <p
              className="font-mono text-[0.7rem] uppercase tracking-widest flex items-center gap-2"
              style={{ color: 'var(--color-text-dim)' }}
            >
              <Loader2 size={12} className="animate-spin" aria-hidden="true" />
              Searching Wikipedia · Consulting the LLM…
            </p>
            <div className="flex flex-col gap-2">
              {[80, 100, 65].map((w, i) => (
                <div key={i} className="shimmer rounded" style={{ height: '1rem', width: `${w}%` }} />
              ))}
            </div>
          </div>
        )}

        {/* ── Hint cards ── */}
        <div className="flex flex-col gap-5">
          <AnimatePresence>
            {hints.map((text, i) => (
              <HintCard key={i} attemptIndex={i} text={text} articleTitle={articleTitle} />
            ))}
          </AnimatePresence>
        </div>

        {/* ── Completion state ── */}
        <AnimatePresence>
          {isComplete && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="flex flex-col items-center gap-4 rounded-xl border p-8 text-center"
              style={{
                backgroundColor: 'rgba(34,197,94,0.08)',
                borderColor: 'var(--color-success)',
              }}
            >
              <div className="font-mono text-2xl" style={{ color: 'var(--color-success)' }} aria-hidden="true">
                ✦
              </div>
              <h2 className="font-display font-bold text-2xl" style={{ color: 'var(--color-success)' }}>
                The vault is open
              </h2>
              <p className="font-body italic text-[1.05rem]" style={{ color: 'var(--color-text-muted)' }}>
                All three hints revealed for &ldquo;{articleTitle}&rdquo;
              </p>
              <button
                onClick={handleReset}
                className="mt-2 rounded-lg px-6 py-2.5 font-body font-semibold text-[1.1rem] transition-all duration-150"
                style={{
                  background: 'linear-gradient(135deg, var(--color-gold), #B8923A)',
                  color: 'var(--color-bg-0)',
                  letterSpacing: '0.06em',
                }}
              >
                Begin Anew
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Footer ad ── */}
        <div className="flex justify-center pb-8">
          <AdsensePlaceholder width={728} height={90} label="Footer Ad" />
        </div>
      </div>

      {/* Settings modal */}
      <SettingsModal
        open={settingsOpen}
        settings={settings}
        onSave={setSettings}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  )
}
