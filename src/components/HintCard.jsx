import { motion } from 'framer-motion'
import { ATTEMPT_CONFIG } from '../config/attempts.js'

/**
 * HintCard
 * Animated card showing a hint for one attempt.
 *
 * Props:
 *   attemptIndex – 0-based index into ATTEMPT_CONFIG
 *   text         – hint string
 *   articleTitle – Wikipedia article title
 */
export function HintCard({ attemptIndex, text, articleTitle }) {
  const cfg  = ATTEMPT_CONFIG[attemptIndex]
  const Icon = cfg.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="rounded-xl border overflow-hidden"
      style={{
        backgroundColor: 'var(--color-bg-2)',
        borderColor:     'var(--color-border)',
      }}
    >
      {/* Gold top-edge line */}
      <div
        className="h-0.5 w-full"
        style={{
          background: 'linear-gradient(90deg, transparent, var(--color-gold-dim), transparent)',
        }}
      />

      {/* Card header */}
      <div className="flex items-center justify-between gap-3 px-5 pt-4 pb-3">
        <div className="flex items-center gap-3">
          {/* Icon badge */}
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{
              backgroundColor: `${cfg.accentColor}22`,
              border:          `1px solid ${cfg.accentColor}55`,
            }}
          >
            <Icon size={14} style={{ color: cfg.accentColor }} aria-hidden="true" />
          </div>

          {/* Attempt name + description */}
          <div>
            <span
              className="font-display font-bold text-lg leading-none"
              style={{ color: cfg.accentColor }}
            >
              {cfg.label}
            </span>
            <span
              className="ml-2 font-body italic text-[0.95rem]"
              style={{ color: 'var(--color-text-muted)' }}
            >
              — {cfg.description}
            </span>
          </div>
        </div>

        {/* Article title chip */}
        {articleTitle && (
          <span
            className="font-mono text-[0.65rem] px-2 py-1 rounded whitespace-nowrap flex-shrink-0"
            style={{
              backgroundColor: 'var(--color-bg-3)',
              color:           'var(--color-text-dim)',
              border:          '1px solid var(--color-border)',
            }}
          >
            via "{articleTitle}"
          </span>
        )}
      </div>

      {/* Hint body */}
      <p
        className="px-5 pb-5 font-body leading-relaxed"
        style={{
          fontSize:   '1.08rem',
          lineHeight: '1.75',
          color:      'var(--color-text)',
        }}
      >
        {text}
      </p>
    </motion.div>
  )
}
