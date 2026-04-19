# Project Specification: Trivia Whisperer (v1.0)

## 1. Core Concept

**Trivia Whisperer** is a gamified "information retrieval" utility. It
bridges the gap between a direct search engine and a trivia game by
providing educational, contextual hints based on a strictly limited
3-word input.

------------------------------------------------------------------------

## 2. Gameplay & Logic Rules

The application must strictly enforce the following ruleset to maintain
the "gamified" challenge:

### Input Constraint

-   Users must provide exactly three words (one per input field).

### The "Three-Try" Limit

-   **Attempt 1**
    -   User enters 3 words.
    -   System fetches Wikipedia data and generates a
        **"Riddle/Educational Hint."**
-   **Attempt 2**
    -   User can change **exactly one word**.
    -   The other two fields are locked.
    -   System generates a **"Contextual/Historical Hint."**
-   **Attempt 3**
    -   User can change **exactly one word** (from the Attempt 2 set).
    -   System provides a **"Direct/Summary Hint."**

### Post-Game

-   After 3 attempts:
    -   The **Search button is disabled**.
    -   User is prompted with: \> "Did you find your answer?"
    -   Include a **Reset Game** option.

------------------------------------------------------------------------

## 3. The "Hint" Engine (AI & Data)

The app uses a two-step process to generate responses:

### Data Retrieval

-   Use the **Wikipedia Search API** to identify the most relevant page
    title from the 3 keywords.
-   Fetch the extract (summary) via the **MediaWiki Action API**.

### AI Transformation (LLM)

Pass the Wikipedia extract to an LLM (e.g., Gemini Flash) with
persona-based instructions:

-   **Persona 1 -- The Cryptic Scholar** \> Rewrite this information as
    a 2-paragraph educational riddle. Describe the subject's impact and
    history WITHOUT using the subject's name or direct synonyms.

-   **Persona 2 -- The Historian** \> Provide a factual, 2-paragraph
    summary focusing on dates, locations, and surrounding events. Be
    more specific than the first hint but avoid the direct answer if
    possible.

-   **Persona 3 -- The Revealer** \> Provide a concise, 100-word
    educational summary that clearly explains the subject, designed to
    confirm the user's suspicion.

------------------------------------------------------------------------

## 4. UI/UX Design System

### Theme

**Cyber Indigo Scholar**

### Visual Style

  -----------------------------------------------------------------------
  Element      Specification
  ------------ ----------------------------------------------------------
  Primary      Deep Slate (#020617), Electric Cyan (#22d3ee), Neon Purple
  Palette      (#a855f7)

  Accents      Burnished Gold (#f59e0b) for "Tries Remaining" and rewards

  Typography   Sans-serif (Inter/Roboto), bold headers, high-legibility
               body text

  Animations   Framer Motion ("Slide-up" for hints, "Shake" on invalid
               input)
  -----------------------------------------------------------------------

### Component Map

-   **Header**
    -   Minimalist logo
    -   Settings gear (API key input)
-   **Progress Stepper**
    -   3-stage visual bar (Attempt 1 → 2 → 3)
-   **The Input Trinity**
    -   Three stylized input boxes
-   **State Change**
    -   Lock icons appear on restricted fields during Attempts 2 and 3
-   **Action Button**
    -   Primary CTA: **"Seek Wisdom"**
-   **The Hint Card**
    -   Glowing bordered container displaying AI-generated text
-   **AdSense Zones**
    -   `top_leaderboard`: 728x90 placeholder
    -   `hint_footer`: 300x250 or responsive unit below results

------------------------------------------------------------------------

## 5. Technical Requirements

-   **Framework:** React 18+ (Vite)
-   **Styling:** Tailwind CSS
-   **State Management:** React `useState` and `useEffect`
    -   Tracks word differences between turns
-   **Storage:** LocalStorage
    -   Persist current game state across refresh
-   **AdSense Integration:**
    -   Dedicated `AdComponent.jsx` wrapper for `<ins>` tags

------------------------------------------------------------------------

## 6. Success Micro-Copy

-   **Initial State** \> "Three words to unlock the truth."

-   **One Change Allowed** \> "Careful now. You can only swap one word
    to refine your search."

-   **Final Attempt** \> "The final clue. Use your edit wisely."

-   **Success Query** \> "Did you find your answer? \[Yes, Reset\] \[No,
    Try New Topic\]"
