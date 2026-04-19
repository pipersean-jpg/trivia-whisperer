import { Lock } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle } from 'lucide-react'

const LABELS = ['Word 1', 'Word 2', 'Word 3']

/**
 * WordInputs
 * Three keyword fields with lock/change visual states.
 *
 * Props:
 *   words           – string[3]
 *   lockedIndices   – Set<number>
 *   warningVisible  – boolean
 *   onWordChange    – (index, value) => void
 *   disabled        – boolean (while loading)
 */
export function WordInputs({ words, lockedIndices, warningVisible, onWordChange, disabled }) {
  return (
    <div>
      {/* Three columns */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {words.map((word, i) => {
          const locked  = lockedIndices.has(i)
          const changed = word !== '' && !locked

          return (
            <div key={i} className="flex flex-col gap-1">
              {/* Label */}
              <label
                htmlFor={`word-${i}`}
                className="flex items-center gap-1 font-mono text-[0.7rem] uppercase tracking-widest"
                style={{ color: 'var(--color-gold-dim)' }}
              >
                {locked && (
                  <Lock
                    size={10}
                    style={{ color: 'var(--color-text-dim)' }}
                    aria-hidden="true"
                  />
                )}
                {LABELS[i]}
              </label>

              {/* Input */}
              <input
                id={`word-${i}`}
                type="text"
                value={word}
                disabled={locked || disabled}
                placeholder="enter a word…"
                onChange={e => onWordChange(i, e.target.value)}
                className="
                  w-full rounded-lg border px-3 py-2 outline-none
                  font-body text-[1.15rem] transition-all duration-150
                  placeholder:text-[length:1rem]
                "
                style={{
                  fontFamily: "'Crimson Pro', Georgia, serif",
                  backgroundColor: locked
                    ? 'var(--color-bg-1)'
                    : changed
                    ? 'rgba(212,168,67,0.08)'
                    : 'var(--color-bg-2)',
                  borderColor: locked
                    ? 'var(--color-text-dim)'
                    : changed
                    ? 'var(--color-gold)'
                    : 'var(--color-border)',
                  color: locked
                    ? 'var(--color-text-dim)'
                    : 'var(--color-text)',
                  opacity: locked ? 0.55 : 1,
                  // Focus ring via inline style (Tailwind can't reference CSS vars in ring)
                }}
                onFocus={e => {
                  if (!locked) {
                    e.target.style.borderColor = 'var(--color-gold)'
                    e.target.style.boxShadow   = '0 0 0 3px var(--color-gold-glow)'
                  }
                }}
                onBlur={e => {
                  e.target.style.boxShadow = 'none'
                  if (!changed) {
                    e.target.style.borderColor = locked
                      ? 'var(--color-text-dim)'
                      : 'var(--color-border)'
                  }
                }}
              />
            </div>
          )
        })}
      </div>

      {/* One-word warning toast */}
      <AnimatePresence>
        {warningVisible && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="mt-3 flex items-center gap-2 rounded-lg border px-4 py-2"
            style={{
              background:   'rgba(239,68,68,0.10)',
              borderColor:  'var(--color-danger)',
              color:        'var(--color-danger)',
              fontFamily:   "'Crimson Pro', Georgia, serif",
              fontSize:     '1rem',
            }}
            role="alert"
          >
            <AlertTriangle size={14} aria-hidden="true" />
            Strictly one word change allowed
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
