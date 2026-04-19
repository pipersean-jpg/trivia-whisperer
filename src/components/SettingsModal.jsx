import { X, Key, ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

const PROVIDERS = [
  { value: 'gemini', label: 'Google Gemini',  defaultModel: 'gemini-1.5-flash' },
  { value: 'groq',   label: 'Groq',           defaultModel: 'llama3-8b-8192' },
  { value: 'openai', label: 'OpenAI',         defaultModel: 'gpt-4o-mini' },
]

const FREE_TIER_INFO = {
  gemini: 'Gemini 1.5 Flash has a generous free tier — no credit card needed. Get a key at aistudio.google.com.',
  groq:   'Groq offers a free tier with rate limits. Sign up at console.groq.com.',
  openai: 'OpenAI requires a paid account. Get a key at platform.openai.com.',
}

/**
 * SettingsModal
 *
 * Props:
 *   open        – boolean
 *   settings    – { provider, model, apiKey }
 *   onSave      – (settings) => void
 *   onClose     – () => void
 */
export function SettingsModal({ open, settings, onSave, onClose }) {
  const handleSubmit = (e) => {
    e.preventDefault()
    const fd = new FormData(e.target)
    onSave({
      provider: fd.get('provider'),
      model:    fd.get('model') || null,
      apiKey:   fd.get('apiKey'),
    })
    onClose()
  }

  const currentProvider = settings?.provider || 'gemini'
  const providerInfo    = FREE_TIER_INFO[currentProvider] || ''

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(11,15,26,0.85)', backdropFilter: 'blur(4px)' }}
          onClick={e => { if (e.target === e.currentTarget) onClose() }}
        >
          <motion.div
            key="modal"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0,  scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="w-full max-w-[520px] rounded-2xl border overflow-hidden"
            style={{
              backgroundColor: 'var(--color-bg-1)',
              borderColor:     'var(--color-border)',
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="settings-title"
          >
            {/* Gold top edge */}
            <div
              className="h-0.5 w-full"
              style={{
                background: 'linear-gradient(90deg, transparent, var(--color-gold-dim), transparent)',
              }}
            />

            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-5 pb-0">
              <h2
                id="settings-title"
                className="font-display font-bold text-xl"
                style={{ color: 'var(--color-gold)' }}
              >
                Settings
              </h2>
              <button
                onClick={onClose}
                className="rounded-lg p-1.5 transition-colors"
                style={{ color: 'var(--color-text-muted)' }}
                aria-label="Close settings"
              >
                <X size={18} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="px-6 pb-6 pt-5 flex flex-col gap-4">

              {/* Provider */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="provider"
                  className="font-mono text-[0.7rem] uppercase tracking-widest"
                  style={{ color: 'var(--color-gold-dim)' }}
                >
                  Provider
                </label>
                <div className="relative">
                  <select
                    id="provider"
                    name="provider"
                    defaultValue={settings?.provider || 'gemini'}
                    className="w-full appearance-none rounded-lg border px-3 py-2 pr-8 outline-none"
                    style={{
                      backgroundColor: 'var(--color-bg-2)',
                      borderColor:     'var(--color-border)',
                      color:           'var(--color-text)',
                      fontFamily:      "'Crimson Pro', Georgia, serif",
                      fontSize:        '1.05rem',
                    }}
                  >
                    {PROVIDERS.map(p => (
                      <option key={p.value} value={p.value}>{p.label}</option>
                    ))}
                  </select>
                  <ChevronDown
                    size={14}
                    className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: 'var(--color-text-dim)' }}
                  />
                </div>
              </div>

              {/* Model (optional) */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="model"
                  className="font-mono text-[0.7rem] uppercase tracking-widest"
                  style={{ color: 'var(--color-gold-dim)' }}
                >
                  Model
                  <span
                    className="ml-1 normal-case"
                    style={{ color: 'var(--color-text-dim)' }}
                  >
                    (optional — uses default if blank)
                  </span>
                </label>
                <input
                  id="model"
                  name="model"
                  type="text"
                  defaultValue={settings?.model || ''}
                  placeholder={
                    PROVIDERS.find(p => p.value === currentProvider)?.defaultModel || ''
                  }
                  className="w-full rounded-lg border px-3 py-2 outline-none"
                  style={{
                    backgroundColor: 'var(--color-bg-2)',
                    borderColor:     'var(--color-border)',
                    color:           'var(--color-text)',
                    fontFamily:      "'Crimson Pro', Georgia, serif",
                    fontSize:        '1.05rem',
                  }}
                />
              </div>

              {/* API Key */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="apiKey"
                  className="font-mono text-[0.7rem] uppercase tracking-widest"
                  style={{ color: 'var(--color-gold-dim)' }}
                >
                  API Key
                </label>
                <div className="relative">
                  <Key
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: 'var(--color-text-dim)' }}
                  />
                  <input
                    id="apiKey"
                    name="apiKey"
                    type="password"
                    defaultValue={settings?.apiKey || ''}
                    placeholder="paste your key here"
                    required
                    className="w-full rounded-lg border pl-9 pr-3 py-2 outline-none"
                    style={{
                      backgroundColor: 'var(--color-bg-2)',
                      borderColor:     'var(--color-border)',
                      color:           'var(--color-text)',
                      fontFamily:      "'JetBrains Mono', monospace",
                      fontSize:        '0.85rem',
                    }}
                  />
                </div>
                <p
                  className="font-mono text-[0.65rem]"
                  style={{ color: 'var(--color-text-dim)' }}
                >
                  Stored in memory only — never saved or logged.
                </p>
              </div>

              {/* Free tier info */}
              {providerInfo && (
                <div
                  className="rounded-lg border p-3 text-[0.9rem]"
                  style={{
                    backgroundColor: 'var(--color-bg-2)',
                    borderColor:     'var(--color-border)',
                    color:           'var(--color-text-muted)',
                    fontFamily:      "'Crimson Pro', Georgia, serif",
                    lineHeight:      '1.5',
                  }}
                >
                  {providerInfo}
                </div>
              )}

              {/* Save */}
              <button
                type="submit"
                className="mt-1 rounded-lg px-6 py-2.5 font-body font-semibold text-[1.1rem] tracking-wide transition-all duration-150"
                style={{
                  background:  'linear-gradient(135deg, var(--color-gold), #B8923A)',
                  color:       'var(--color-bg-0)',
                  letterSpacing: '0.06em',
                }}
                onMouseOver={e  => { e.currentTarget.style.opacity = '0.85'; e.currentTarget.style.transform = 'translateY(-1px)' }}
                onMouseOut={e   => { e.currentTarget.style.opacity = '1';    e.currentTarget.style.transform = 'none' }}
              >
                Save Settings
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
