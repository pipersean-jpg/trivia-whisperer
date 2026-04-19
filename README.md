# Handoff: Trivia Whisperer

## Overview

**Trivia Whisperer** is a gamified "information retrieval" utility that sits between a direct search engine and a trivia game. A user enters exactly **three keywords** (one per input field), and the app generates an educational, contextual hint using Wikipedia as the data source and an LLM for persona-based transformation. The user has **three attempts** — each one produces a progressively more revealing hint from a different "scholar" persona.

The prototype in this bundle demonstrates the full game loop, the lock-rules between attempts, the hint display, and the post-game resolve flow.

---

## About the Design Files

The files in this bundle are **design references created in HTML** — prototypes showing intended look, copy, and behavior. **They are not production code to copy directly.**

Your task: **recreate these HTML designs in a real application environment.** The original spec calls for **React (Vite) + Tailwind CSS + lucide-react** — if you're starting from scratch, use that stack. If you're integrating into an existing codebase, follow that codebase's established patterns (component library, styling approach, state management) and match the design visually.

---

## Fidelity

**High-fidelity.** The prototype is pixel-level reference for colors, typography, spacing, border treatments, shadows, and micro-interactions. Recreate it faithfully.

---

## Visual Direction

A warm, **bright, playful** aesthetic — not dark-mode. Deliberately friendly and confident, with chunky 2-2.5px dark borders and **offset (neo-brutalist) drop shadows** that give buttons and panels a tactile, stickerbook feel.

- **Background**: cream (`#fef7ec`) with three soft radial glows (gold top-right, indigo bottom-left, pink top-center).
- **Panels**: pure white with a 2px dark-ink border and a `0 6px 0 var(--ink)` hard shadow (no blur).
- **Type**: *Fraunces* (italic 800) for display/headings, *Inter* (400/500/600/700/800) for body, *JetBrains Mono* (400/500/600) for eyebrow labels, stepper numbers, and meta chips.
- **Line-height**: generous throughout — body 1.7, hint paragraphs 1.9, headings 1.1.

---

## Screens / Views

Everything lives on **one centered page**, max-width **860 px**, vertical stack of sections.

### 1. Header
- **Layout**: flex row, space-between.
- **Left cluster**: LogoMark (52×52, white, 2.5px ink border, 5×5 offset ink shadow, rounded 16; contains three stroked lines icon in the accent color; a 16px gold dot with ink border sits at top-right corner). Beside it: mono eyebrow "v 1.0 · beta" in muted tone, then the wordmark: **"Trivia *Whisperer*"** (Fraunces italic 26px, "Whisperer" in accent color).
- **Right cluster**: "Wiki corpus" chip (white, 1.5px line border, mono 11px, mint status dot with glow) and a 44×44 settings gear button (white, 2px ink border, 0 4px 0 ink shadow, rounded 12).

### 2. Leaderboard Ad Slot
- Full-width up to **728 × 90**. Dashed 1.5px border, diagonal 135° stripe fill, mono 11px label "◇ adsense · top_leaderboard" with 10px subtitle "728 × 90 · above-the-fold banner". Centered.

### 3. Headline
- Centered.
- **Eyebrow pill**: "A GAMIFIED HINT ENGINE" — white bg, 2px ink border, 0 4px 0 ink shadow, rounded 999, mono 11px, 0.16em tracking; includes a pink 8px dot.
- **H1**: Fraunces italic 52px, line-height 1.08. Two-tone: first half (`Three words to`) in ink color; **"unlock the truth."** is a gradient (indigo → pink, `background-clip: text`).
- **Sub**: Inter 16px, line-height 1.8, muted ink color, max-width 560 px.

### 4. Tracker Panel
Panel with 28 px padding.
- **Top row**: 3-step stepper + tries badge.
  - **Stepper**: three cells, each 40×40 rounded 12 with 2px border. Active cell: filled with accent, white text, accent-colored drop shadow. Done cell: mint fill with check icon (strokeWidth 3). Future cells: white with ink-2 text, `0 2px 0 line-2` shadow. 24×3 connector bars between cells turn mint when passed. Each cell has a 14px label beside it: mono 10px "Attempt N" and bold 14px label ("Riddle" / "Context" / "Reveal").
  - **Tries badge**: gold gradient (`#fff5d6 → #ffe9a8`) pill, 2px gold border, `0 6px 0 var(--gold-2), 0 12px 28px -12px rgba(255,181,37,0.6)` shadow. Gently bobs ±4px every 3.8s. Contains a filled flame icon, mono 26px count in `#7a4a00`, and mono 10px uppercase "TRIES LEFT".
- **HintBanner** (below dashed divider, 22px margin): colored pill message that changes with attempt/state:
  - Attempt 1 idle → indigo pill (`#eef0ff` bg, indigo-2 text): "Three words to unlock the truth."
  - Attempt 2 → gold pill (`#fff4c7` bg, `#6b4400` text): "Careful now. You can only swap one word to refine your search."
  - Attempt 3 → pink pill (`#ffe3ec` bg, `#9e1f54` text): "The final clue. Use your edit wisely."
  - Done → gold pill: "Three attempts spent. Reset to try another topic."
  - Confirmed → mint pill (`#e0f6e9` bg, `#14623e` text): "Answer confirmed. The scholar rests."

### 5. The Input Trinity Panel
- **Section header**: left — 30×30 indigo square with "3" in mono 13px and `0 4px 0 indigo-2` shadow, beside the Fraunces italic 20px title "The Input Trinity" with mono 11px caption "one word per field · no spaces". Right (when locksActive && editingIndex !== null) — a white bordered "Undo change" button with refresh icon.
- **Three inputs in a CSS grid** (`1fr 1fr 1fr`, 14 px gap).
  - Each cell: 68 px tall (airy) / 60 px (cozy), rounded 14, 2.5px border.
  - **Unlocked**: white bg, ink border, `0 4px 0 ink` shadow. Mint 8px status dot on right.
  - **Active (editable, post-lock)**: white bg, cyan-2 border, `0 6px 0 cyan-2` shadow, pulsing cyan glow animation (2.2s). Right-edge label reads "EDIT" in cyan-2 mono.
  - **Locked**: `#f8f1de` bg, line-2 border, no drop shadow, muted ink text, lock icon on right.
  - **Field label pill** (floats over top-left of input): mono 10px uppercase "Word 1/2/3". White bg, ink border normally; cyan fill with cyan-2 border when active.
  - **Placeholder**: `glass`, `sand`, `light` for fields 1/2/3.
  - Input text: Inter 18px 700, letter-spacing -0.01em, 18px left padding, 48px right padding (to clear status icon).
- **Seek Button** below inputs (22 px margin-top): 64 px tall, rounded 16, filled with accent color, 2.5px ink border, white Inter 17px 800 text, `0 6px 0 ink, 0 18px 40px -12px rgba(91,75,255,0.5)` shadow. Translates 3 px down on mousedown (shadow collapses to `0 3px 0 ink`). Icons flank text: sparkles left, arrow-right right. **Label changes by attempt/state**:
  - Attempt 1: "Seek Wisdom"
  - Attempt 2: "Refine the Query"
  - Attempt 3: "Reveal the Truth"
  - Loading: spinner + "Consulting the scholar…"
  - Done: "Three attempts spent" (disabled)
  - Confirmed: "Answer confirmed" (disabled)
- **Legend row** (18 px margin-top): three mono 11px uppercase items with 10×10 ink-bordered color chips — "Editable" (cyan), "Locked" (mute + lock icon), "Committed" (mint).

### 6. Hint Card
Appears once at least one hint has been generated. Slide-up animation on mount (`translateY(16→0)`, 380ms ease).
- Shell: `linear-gradient(180deg, #fffaee 0%, #fff 60%)`, 2.5px ink border, rounded 22, 30 px padding, `0 8px 0 ink, 0 40px 80px -30px rgba(23,20,39,0.25)`.
- **Top-right ribbon (absolutely positioned, -12 top)**: gold fill, ink border, rounded 10, mono 11px uppercase "SCROLL · 0N", `0 4px 0 ink`.
- **Header row**:
  - Left: 46×46 gold square with scroll icon (2.5px ink border, `0 4px 0 ink`), then a two-line block — mono 11px 0.18em uppercase "PERSONA · {label}" in gold-2, then Fraunces italic 24px title.
  - Right: **persona tab pills** (when ≥ 2 hints) — mono 11px uppercase in a rounded-999 pill with 2px ink border. Inactive: white bg, ink text, `0 3px 0 ink`. Active: ink bg, white text, `0 2px 0 ink-2`.
- **Subtitle line**: Inter 14px muted.
- **Body**: two paragraphs, 16px/1.9, `text-wrap: pretty`. First letter of first paragraph is **dropcap**: Fraunces italic 56px, line-height 0.9, colored with the accent, floated left, 14 px right margin.
- **Divider + resolve bar**: 2px dashed top border, space-between row.
  - Left: eye icon + "Is this what you were looking for?" (14px ink-2).
  - Right: two buttons in-progress state:
    - **"Yes, got it"** → mint `#7cd4a9` bg, `#083c23` text, 2px ink border, `0 4px 0 ink`, check icon.
    - **"No — try again"** → pink `#ff5fa2` bg, white text, 2px ink border, `0 4px 0 ink`, refresh icon.
  - When done or confirmed: single **"Reset game"** button (white, ink border, `0 4px 0 ink`).

### 7. Hint Footer Ad
- `728 × 120` placeholder with identical ad-slot styling as top banner.
- Note row below: mono 11px "◇ desktop ≥ 1280 px renders a 160 × 600 skyscraper in the right gutter".

### 8. Footer
- 2px dashed top border (20 px margin-top, 24 px padding-top).
- Space-between: © line and three textual links (Privacy / Terms / Wikipedia), all in muted ink, 13 px, line-height 1.8.

### 9. Settings Drawer
- Opens from right, 400 px wide, white bg, full height, `slideUp` entrance animation, black 35% backdrop with 4 px blur.
- Contents: Fraunces "Settings" header + close X, then **LLM API Key** field (password input with key icon, mono 14px inside), caption explaining local-only storage, divider, then three **Persona pack** cards — each: 32×32 colored badge ("01"/"02"/"03") in the persona's tint (indigo / cyan-2 / gold-2), name in 15px 700, description in 13px muted.

### 10. Tweaks Panel
- Floats bottom-right, 300 px wide, 2px ink border, rounded 18, `0 8px 0 ink` shadow.
- Header: sliders icon + Fraunces 18px "Tweaks" + close.
- Rows:
  - **Button color**: 4 swatches (30×30 rounded 10). Active has 3px ink border.
  - **Density**: two buttons "cozy" / "airy". Active is filled ink with white text.
  - **Jump to attempt**: 1 / 2 / 3 buttons. Active is cyan.
  - **Background grid**: toggle (ink-bordered pill, indigo fill when on).
  - **Ad placeholders**: toggle.

---

## Interactions & Behavior

### Game Rules
- **Attempt 1**: all three fields open. User types one word per field (no spaces allowed — whitespace is stripped on change). Clicking the CTA validates, shows loading for ~900 ms, then reveals Persona 01 "Cryptic Scholar" hint.
- **Attempt 2** (after user hits "No — try again"):
  - `committedWords` snapshots the previous turn's words.
  - `editingIndex` starts `null`.
  - All fields visually locked until the user **starts typing** in any one — that field becomes the single editable field and all others hard-lock.
  - Attempting to change a second field shows a toast ("Only one word can change per attempt — unlock field N first.") and a shake animation on the input row.
  - "Undo change" button appears when `editingIndex !== null` — resets words to `committedWords` and frees the choice again.
  - On submit, reveals Persona 02 "Historian" hint.
- **Attempt 3**: same rules as attempt 2, reveals Persona 03 "Revealer".
- **End of game**:
  - If user clicked "Yes, got it" at any point → `outcome = "yes"`, state becomes `done`. CTA disables with label "Answer confirmed". HintBanner turns mint.
  - After third "No": state becomes `done`. CTA disables. HintBanner turns gold. Resolve bar now shows only a **"Reset game"** button.
- **Reset** wipes state back to initial.

### Validations & Toasts
- Empty fields on submit → warn toast + shake.
- Resubmitting with unchanged words → warn toast (no shake).

### Animations
- `shake` (320ms, cubic-bezier) on invalid input.
- `slideUp` (380ms) on HintCard mount.
- `pulseActive` (2.2s infinite) on active input border.
- `bob` (3.8s infinite) on Tries badge.
- `toastIn` (220ms) for toasts.
- Spinner inside CTA button during loading (0.8s linear).
- Button press: translate 3 px down + shadow collapse on mousedown.

### Persistence
- `localStorage["tw_game"]` stores the full game state (JSON).
- `localStorage["tw_apikey"]` stores the API key.
- Both restored on mount.

---

## State Management

Single React `useState` object:

```ts
{
  attempt: 1 | 2 | 3,
  maxAttempts: 3,
  words: [string, string, string],
  committedWords: null | [string, string, string],
  editingIndex: null | 0 | 1 | 2,
  hints: Record<1 | 2 | 3, HintPayload>,
  state: "idle" | "loading" | "revealed" | "done",
  outcome: null | "yes"
}
```

Plus: `toast`, `shake`, `settingsOpen`, `tweaksOpen`, `apiKey`.

### Derived
- `remaining = max(0, 3 − (attempt − 1) − (revealed|done ? 1 : 0))`
- `canEdit(i)` = attempt 1 OR no committedWords OR editingIndex === null OR i === editingIndex.
- `locksActive = attempt > 1 && committedWords != null`.

---

## Data & LLM Integration

The prototype stubs content. Real implementation:

1. **Wikipedia search** — `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch={3 words joined by space}&format=json&origin=*` → take top hit's `title`.
2. **Wikipedia extract** — `action=query&prop=extracts&exintro=1&explaintext=1&titles={title}`.
3. **LLM transform** with the three personas (prompts in the spec):
   - **Persona 01 — Cryptic Scholar**: 2-paragraph riddle describing impact & history WITHOUT the subject's name or direct synonyms.
   - **Persona 02 — Historian**: 2 paragraphs, dates/locations/surrounding events; more specific but avoid the direct answer.
   - **Persona 03 — Revealer**: concise ~100-word educational summary that clearly explains the subject.
4. **API key** comes from the Settings drawer (stored in `localStorage`).

---

## Design Tokens

### Colors
| Token | Hex | Usage |
|---|---|---|
| `--bg` | `#fef7ec` | Page background (cream) |
| `--bg-2` | `#fffaf1` | Panel/sub-surface |
| `--surface` | `#ffffff` | Cards, drawers |
| `--surface-2` | `#fff8ea` | Alt surface |
| `--ink` | `#171427` | Body text, borders (warm near-black) |
| `--ink-2` | `#3c3552` | Secondary text |
| `--mute` | `#7a7296` | Meta text |
| `--line` | `#efe4cc` | Soft divider |
| `--line-2` | `#e4d5b3` | Stronger divider / dashed borders |
| `--indigo` | `#5b4bff` | Primary CTA / accent default |
| `--indigo-2` | `#3d2cd9` | CTA pressed / dark companion |
| `--cyan` | `#18c7d9` | Active-field highlight |
| `--cyan-2` | `#0ea8b8` | Active shadow / text |
| `--gold` | `#ffb525` | Tries remaining, hint ribbon |
| `--gold-2` | `#eb8f00` | Tries shadow |
| `--pink` | `#ff5fa2` | "No" action, final-attempt banner |
| `--mint` | `#7cd4a9` | Success, "Yes" action, committed fields |
| `--tangerine` | `#ff8a46` | Alt accent option |

### Typography
- **Display**: Fraunces, opsz auto, weights 500/700/800, italic for emphasis. Sizes: H1 52/1.08, section titles 20-24, logo 26.
- **Body**: Inter 400/500/600/700/800. 16/1.8 for narrative, 14/1.7 for supporting, 13/1.6 for meta/buttons.
- **Mono**: JetBrains Mono 400/500/600/700/800. Used at 10-11px with 0.08-0.3em tracking for labels, stepper numbers, chips, and the tries count (26px).

### Spacing & Radii
- Page gutter: 24 px; vertical section gap: 28 px (airy) / 20 px (cozy).
- Panel padding: 28 px (airy) / 20 px (cozy).
- Input grid gap: 14 px. Input height: 68 px (airy) / 60 px (cozy).
- Radii: pill 999; chip 10-12; input 14; panel 20; hint card 22; tweaks/settings 16-18; logo 16.
- Button active-press offset: 3 px translateY.

### Shadows
- Panel: `0 6px 0 var(--ink), 0 30px 60px -30px rgba(23,20,39,0.25)`
- Icon/answer button: `0 4px 0 var(--ink)`
- CTA idle: `0 6px 0 var(--ink), 0 18px 40px -12px rgba(91,75,255,0.5)`
- CTA pressed: `0 3px 0 var(--ink)`
- Hint card: `0 8px 0 var(--ink), 0 40px 80px -30px rgba(23,20,39,0.25)`
- Tries badge: `0 6px 0 var(--gold-2), 0 12px 28px -12px rgba(255,181,37,0.6)`
- Stepper active cell: `0 8px 22px -6px {accent}aa`
- Active input: `0 6px 0 var(--cyan-2)`

---

## AdSense Integration

Three designated `<ins>` slot wrappers:

1. **top_leaderboard** — directly below header, above headline. `728 × 90`.
2. **hint_footer** — below hint card. Responsive: `300 × 250` on mobile, `728 × 90` on desktop.
3. **Sidebar skyscraper** — marked as text note only in prototype. At viewport ≥ 1280 px, render a `160 × 600` slot in the right gutter.

Wrap each in a dedicated `AdComponent.jsx` component that renders an `<ins class="adsbygoogle">` with the Google publisher ID and slot from env, and pushes `(adsbygoogle = window.adsbygoogle || []).push({})` on mount. In the meantime, keep a visible dashed-border fallback (exactly as shown in the prototype) so layout never collapses.

---

## Assets
- No raster assets — all icons are inline SVG (Lucide geometry). Use `lucide-react` package in the real build.
- Fonts loaded from Google Fonts: **Fraunces**, **Inter**, **JetBrains Mono**.

---

## Files in This Bundle
- `Trivia Whisperer.html` — the prototype entry point with design tokens in `:root` CSS and Babel/React loader.
- `app.jsx` — all React components and game logic.
- `uploads/trivia_whisperer_spec.md` — the original product spec (gameplay rules, persona prompts, success micro-copy).
- `README.md` — this document.

## Suggested Source Structure (React + Vite + Tailwind)

```
src/
  App.tsx
  main.tsx
  index.css                // tokens as CSS custom properties + Tailwind layers
  components/
    Header.tsx
    Stepper.tsx
    TriesBadge.tsx
    HintBanner.tsx
    InputTrinity/
      index.tsx
      InputCell.tsx
    SeekButton.tsx
    HintCard.tsx
    AdSlot.tsx
    SettingsDrawer.tsx
    TweaksPanel.tsx
    Toast.tsx
  game/
    useGame.ts              // state machine + localStorage persistence
    rules.ts                // canEdit, arraysEqual, validateSubmit
    personas.ts             // prompt templates
  services/
    wikipedia.ts            // search + extract
    llm.ts                  // persona transform
```

The CSS tokens listed above map 1:1 to Tailwind theme extensions — put them under `theme.extend.colors`, `theme.extend.boxShadow`, and `theme.extend.fontFamily`.
