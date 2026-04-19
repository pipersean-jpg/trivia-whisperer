/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'bg-0':          'var(--color-bg-0)',
        'bg-1':          'var(--color-bg-1)',
        'bg-2':          'var(--color-bg-2)',
        'bg-3':          'var(--color-bg-3)',
        'border-dim':    'var(--color-border)',
        'gold':          'var(--color-gold)',
        'gold-dim':      'var(--color-gold-dim)',
        'gold-glow':     'var(--color-gold-glow)',
        'blue-accent':   'var(--color-blue-accent)',
        'purple-accent': 'var(--color-purple-accent)',
        'text':          'var(--color-text)',
        'text-muted':    'var(--color-text-muted)',
        'text-dim':      'var(--color-text-dim)',
        'danger':        'var(--color-danger)',
        'success':       'var(--color-success)',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body:    ['"Crimson Pro"', 'Georgia', 'serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      maxWidth: {
        content: '680px',
      },
      screens: {
        sidebar: '1280px',
      },
    },
  },
  plugins: [],
}
