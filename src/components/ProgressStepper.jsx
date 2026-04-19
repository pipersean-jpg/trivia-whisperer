import { Check } from 'lucide-react'
import { ATTEMPT_CONFIG } from '../config/attempts.js'

/**
 * ProgressStepper
 * Three dots connected by lines — active / done / pending states.
 *
 * Props:
 *   attempt – current attempt number (1–3)
 */
export function ProgressStepper({ attempt }) {
  return (
    <div className="flex items-center justify-center gap-0">
      {ATTEMPT_CONFIG.map((cfg, i) => {
        const stepNum = i + 1
        const isDone    = stepNum < attempt
        const isActive  = stepNum === attempt
        const isPending = stepNum > attempt

        const Icon = cfg.icon

        return (
          <div key={i} className="flex items-center">
            {/* Connector line (before every step except first) */}
            {i > 0 && (
              <div
                className="h-px w-20 transition-colors duration-500"
                style={{
                  backgroundColor: isDone || isActive
                    ? 'var(--color-gold-dim)'
                    : 'var(--color-border)',
                }}
              />
            )}

            {/* Step column */}
            <div className="flex flex-col items-center gap-2">
              {/* Dot */}
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300"
                style={{
                  backgroundColor: isActive
                    ? 'var(--color-gold)'
                    : isDone
                    ? 'rgba(212,168,67,0.15)'
                    : 'var(--color-bg-2)',
                  borderColor: isActive
                    ? 'var(--color-gold)'
                    : isDone
                    ? 'var(--color-gold-dim)'
                    : 'var(--color-border)',
                  boxShadow: isActive
                    ? '0 0 12px var(--color-gold-glow)'
                    : 'none',
                }}
              >
                {isDone ? (
                  <Check
                    size={14}
                    style={{ color: 'var(--color-gold-dim)' }}
                    aria-hidden="true"
                  />
                ) : (
                  <Icon
                    size={14}
                    style={{
                      color: isActive
                        ? 'var(--color-bg-0)'
                        : 'var(--color-text-dim)',
                    }}
                    aria-hidden="true"
                  />
                )}
              </div>

              {/* Label */}
              <span
                className="font-mono text-[0.65rem] uppercase tracking-widest"
                style={{
                  color: isActive
                    ? 'var(--color-gold)'
                    : isDone
                    ? 'var(--color-gold-dim)'
                    : 'var(--color-text-dim)',
                }}
              >
                {cfg.label}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
