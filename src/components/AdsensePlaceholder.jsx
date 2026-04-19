import { useEffect, useRef } from 'react'

/**
 * AdsensePlaceholder
 * Replace data-ad-client and data-ad-slot before deploying.
 *
 * Props:
 *   width   – number (px)
 *   height  – number (px)
 *   label   – string (shown while pending)
 *   live    – boolean — set to true after replacing ad-client/slot values
 */
export function AdsensePlaceholder({ width, height, label = 'Advertisement', live = false }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!live || !ref.current) return
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch (_) {
      // adsbygoogle not loaded yet — no-op
    }
  }, [live])

  if (live) {
    return (
      <ins
        ref={ref}
        className="adsbygoogle"
        style={{ display: 'inline-block', width, height }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
        data-ad-slot="XXXXXXXXXX"
      />
    )
  }

  // Placeholder (design mode)
  return (
    <div
      style={{
        width,
        height,
        maxWidth: '100%',
        backgroundColor: 'var(--color-bg-1)',
        border:          '1px dashed var(--color-border)',
        borderRadius:    '6px',
        display:         'flex',
        alignItems:      'center',
        justifyContent:  'center',
      }}
    >
      <span
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize:   '0.65rem',
          color:      'var(--color-text-dim)',
          textAlign:  'center',
          padding:    '0 8px',
        }}
      >
        {label}
        <br />
        {width}×{height}
      </span>
    </div>
  )
}
