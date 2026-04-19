/* Trivia Whisperer — bright & playful */
const { useState, useEffect, useRef } = React;

/* ---------- Icons ---------- */
const Icon = ({ d, size = 18, stroke = "currentColor", fill = "none", className = "", strokeWidth = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke}
    strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
    {d}
  </svg>
);
const IconGear = (p) => <Icon {...p} d={<>
  <circle cx="12" cy="12" r="3" />
  <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 19.4 9c.1.6.6 1 1.1 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" />
</>} />;
const IconLock = (p) => <Icon {...p} d={<>
  <rect x="4" y="11" width="16" height="10" rx="2" />
  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
</>} />;
const IconSparkles = (p) => <Icon {...p} d={<>
  <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" />
</>} />;
const IconScroll = (p) => <Icon {...p} d={<>
  <path d="M8 21h12a2 2 0 0 0 2-2v-2H10" />
  <path d="M19 17V5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v3h2" />
  <path d="M15 8H4" /><path d="M15 12H4" /><path d="M15 16H4" />
</>} />;
const IconFlame = (p) => <Icon {...p} d={<>
  <path d="M8.5 14.5A2.5 2.5 0 0 0 11 17c1.5 0 3-1 3-3 0-2-2-2-2-4 0-1 1-2 1-2s-4 0-6 5c-.5 1.5 0 2 1.5 1.5Z" />
  <path d="M12 2s4 4 4 8a4 4 0 1 1-8 0c0-2 1-3 1-3" />
</>} />;
const IconArrowRight = (p) => <Icon {...p} d={<><path d="M5 12h14" /><path d="m13 5 7 7-7 7" /></>} />;
const IconCheck = (p) => <Icon {...p} d={<><path d="M20 6 9 17l-5-5" /></>} />;
const IconX = (p) => <Icon {...p} d={<><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>} />;
const IconRefresh = (p) => <Icon {...p} d={<>
  <path d="M3 12a9 9 0 0 1 15-6.7L21 8" /><path d="M21 3v5h-5" />
  <path d="M21 12a9 9 0 0 1-15 6.7L3 16" /><path d="M3 21v-5h5" />
</>} />;
const IconAlert = (p) => <Icon {...p} d={<>
  <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
  <path d="M12 9v4" /><path d="M12 17h.01" />
</>} />;
const IconSliders = (p) => <Icon {...p} d={<>
  <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3" />
  <path d="M1 14h6M9 8h6M17 16h6" />
</>} />;
const IconBook = (p) => <Icon {...p} d={<>
  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
</>} />;
const IconEye = (p) => <Icon {...p} d={<>
  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
  <circle cx="12" cy="12" r="3" />
</>} />;
const IconKey = (p) => <Icon {...p} d={<>
  <circle cx="7.5" cy="15.5" r="4.5" />
  <path d="M21 2l-9.6 9.6M15.5 7.5l3 3M18 4l3 3" />
</>} />;

/* ---------- Sample hint content ---------- */
const SAMPLE_HINTS = {
  1: {
    label: "Cryptic Scholar",
    title: "The Riddle",
    subtitle: "Impact, without the name.",
    body: [
      "It began as a quiet proposal in a quieter room — an attempt to let scholars trade thought without a courier. Within three decades the proposal had swallowed commerce, rewritten language, and taught every literate child a new verb.",
      "Its architecture is a lattice of agreements rather than any single machine. It has no center and no flag, yet borders rearrange themselves around it daily. The noun you seek is the scaffolding of the century that named it."
    ]
  },
  2: {
    label: "The Historian",
    title: "Context & Dates",
    subtitle: "Who, where, when — almost.",
    body: [
      "Its foundational protocols were ratified in 1983 between a handful of American research universities. Commercial access followed in 1991; the first graphical browser a year later in Illinois.",
      "By 1999 it had reached roughly 280 million users. The standards body governing its addressing conventions sits in Marina del Rey, California, and still meets three times a year."
    ]
  },
  3: {
    label: "The Revealer",
    title: "The Answer",
    subtitle: "Plainly now.",
    body: [
      "The subject is the Internet — a global system of interconnected computer networks using the TCP/IP protocol suite to link devices worldwide. It carries a vast range of information resources and services, most famously the World Wide Web, launched by Tim Berners-Lee at CERN in 1989.",
      "Today it connects over five billion people and underlies nearly every modern communication, commercial, and cultural institution."
    ]
  }
};

/* ---------- Ad slot ---------- */
function AdSlot({ label, w, h, note }) {
  return (
    <div style={{
      width: "100%", maxWidth: w, height: h, margin: "0 auto",
      borderRadius: 14,
      border: "1.5px dashed var(--line-2)",
      background: "repeating-linear-gradient(135deg, rgba(23,20,39,0.03) 0 10px, transparent 10px 20px), var(--surface)",
      display: "flex", alignItems: "center", justifyContent: "center",
      color: "var(--mute)",
      position: "relative"
    }} className="mono">
      <ins className="adsbygoogle" style={{ display: "block" }} data-ad-slot={label} />
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase" }}>
        <span>◇ adsense · {label}</span>
        <span style={{ fontSize: 10, opacity: 0.7 }}>{note}</span>
      </div>
    </div>
  );
}

/* ---------- Stepper ---------- */
function Stepper({ attempt, accent }) {
  return (
    <div style={{ display: "flex", alignItems: "stretch", gap: 14, flex: 1, minWidth: 0 }}>
      {[1, 2, 3].map((n, i) => {
        const active = attempt === n;
        const done = attempt > n;
        const bg = active ? accent : (done ? "var(--mint)" : "#ffffff");
        const fg = active ? "#fff" : (done ? "#0a5437" : "var(--ink-2)");
        return (
          <React.Fragment key={n}>
            <div style={{
              display: "flex", alignItems: "center", gap: 14, flex: 1, minWidth: 0,
              opacity: n > attempt ? 0.55 : 1, transition: "all 220ms ease"
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 12,
                display: "grid", placeItems: "center",
                background: bg, color: fg,
                fontFamily: "'JetBrains Mono', monospace", fontSize: 15, fontWeight: 700,
                border: `2px solid ${active ? accent : (done ? "var(--mint)" : "var(--line-2)")}`,
                boxShadow: active ? `0 8px 22px -6px ${accent}aa` : (done ? "0 6px 14px -6px rgba(124,212,169,0.6)" : "0 2px 0 var(--line-2)"),
                transition: "all 220ms ease", flexShrink: 0
              }}>
                {done ? <IconCheck size={18} strokeWidth={3} /> : n}
              </div>
              <div style={{ display: "flex", flexDirection: "column", minWidth: 0, lineHeight: 1.5 }}>
                <span className="mono" style={{ fontSize: 10, color: "var(--mute)", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 600 }}>
                  Attempt {n}
                </span>
                <span style={{
                  fontSize: 14, fontWeight: 600,
                  color: active ? "var(--ink)" : "var(--ink-2)",
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"
                }}>
                  {n === 1 ? "Riddle" : n === 2 ? "Context" : "Reveal"}
                </span>
              </div>
            </div>
            {i < 2 && (
              <div style={{
                flex: "0 0 24px", alignSelf: "center", height: 3, borderRadius: 2,
                background: attempt > n ? "var(--mint)" : "var(--line-2)",
                transition: "background 220ms ease"
              }} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

/* ---------- Tries badge ---------- */
function TriesBadge({ remaining }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 12,
      padding: "10px 16px",
      borderRadius: 14,
      background: "linear-gradient(180deg, #fff5d6 0%, #ffe9a8 100%)",
      border: "2px solid var(--gold)",
      boxShadow: "0 6px 0 var(--gold-2), 0 12px 28px -12px rgba(255,181,37,0.6)"
    }} className="bob">
      <IconFlame size={18} stroke="var(--gold-2)" fill="var(--gold)" strokeWidth={2} />
      <div style={{ display: "flex", alignItems: "baseline", gap: 8, lineHeight: 1 }}>
        <span className="mono" style={{
          fontWeight: 700, fontSize: 26, color: "#7a4a00", lineHeight: 1
        }}>{remaining}</span>
        <span className="mono" style={{
          fontSize: 10, color: "#8a5a00", textTransform: "uppercase",
          letterSpacing: "0.18em", fontWeight: 700
        }}>
          {remaining === 1 ? "Try left" : "Tries left"}
        </span>
      </div>
    </div>
  );
}

/* ---------- Toast ---------- */
function Toast({ kind = "warn", children, onClose }) {
  const palette = {
    warn: { bg: "#fff4c7", border: "var(--gold)", fg: "#6b4400", ico: "var(--gold-2)" },
    info: { bg: "#e4f5ff", border: "var(--cyan)", fg: "#004c57", ico: "var(--cyan-2)" }
  }[kind];
  return (
    <div role="status" style={{
      position: "fixed", top: 24, left: "50%", transform: "translateX(-50%)", zIndex: 100,
      display: "flex", alignItems: "center", gap: 12,
      padding: "12px 18px",
      background: palette.bg,
      border: `2px solid ${palette.border}`,
      color: palette.fg,
      borderRadius: 12,
      boxShadow: "0 20px 60px rgba(100,70,0,0.22)",
      fontSize: 14, fontWeight: 600, lineHeight: 1.5,
      animation: "toastIn 220ms ease both"
    }}>
      <IconAlert size={18} stroke={palette.ico} />
      <span>{children}</span>
      <button onClick={onClose} style={{
        marginLeft: 6, background: "transparent", border: "none", color: palette.fg,
        cursor: "pointer", display: "grid", placeItems: "center", opacity: 0.7
      }}>
        <IconX size={16} />
      </button>
    </div>
  );
}

/* ---------- Settings drawer ---------- */
function SettingsDrawer({ open, onClose, apiKey, setApiKey }) {
  if (!open) return null;
  return (
    <>
      <div onClick={onClose} style={{
        position: "fixed", inset: 0, background: "rgba(23,20,39,0.35)", backdropFilter: "blur(4px)", zIndex: 60
      }} />
      <div style={{
        position: "fixed", top: 0, right: 0, bottom: 0, width: 400, maxWidth: "92vw",
        background: "var(--surface)", borderLeft: "1px solid var(--line)",
        zIndex: 61, padding: "28px 26px", display: "flex", flexDirection: "column", gap: 22,
        animation: "slideUp 260ms ease both", lineHeight: 1.7
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <IconGear size={20} stroke="var(--indigo)" />
            <span className="display" style={{ fontSize: 22 }}>Settings</span>
          </div>
          <button onClick={onClose} style={{ background: "transparent", border: "none", color: "var(--mute)", cursor: "pointer" }}>
            <IconX size={20} />
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <label className="mono" style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--mute)", fontWeight: 700 }}>LLM API Key</label>
          <div style={{ position: "relative" }}>
            <IconKey size={15} stroke="var(--mute)"
              style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
            <input
              type="password"
              placeholder="sk-...  (stored locally only)"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              style={{
                width: "100%", padding: "14px 14px 14px 40px",
                background: "var(--bg-2)", border: "2px solid var(--line)", borderRadius: 10,
                color: "var(--ink)", fontSize: 14, outline: "none",
                fontFamily: "'JetBrains Mono', monospace", lineHeight: 1.5
              }}
            />
          </div>
          <span style={{ fontSize: 13, color: "var(--mute)", lineHeight: 1.7 }}>
            Used to transform Wikipedia extracts through the three personas. Never leaves your browser.
          </span>
        </div>

        <div style={{ height: 1, background: "var(--line)" }} />

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <label className="mono" style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--mute)", fontWeight: 700 }}>Persona pack</label>
          {[
            { k: 1, name: "Cryptic Scholar", desc: "Metaphor-heavy riddle", c: "var(--indigo)" },
            { k: 2, name: "Historian", desc: "Dates, places, facts", c: "var(--cyan-2)" },
            { k: 3, name: "Revealer", desc: "Concise ~100-word summary", c: "var(--gold-2)" }
          ].map(p => (
            <div key={p.k} style={{
              display: "flex", alignItems: "center", gap: 14,
              padding: "14px 16px", background: "var(--bg-2)",
              borderRadius: 12, border: "1.5px solid var(--line)"
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 10,
                display: "grid", placeItems: "center",
                background: p.c, color: "#fff",
                fontFamily: "'JetBrains Mono', monospace", fontSize: 12, fontWeight: 800
              }}>0{p.k}</div>
              <div style={{ lineHeight: 1.6 }}>
                <div style={{ fontSize: 15, fontWeight: 700 }}>{p.name}</div>
                <div style={{ fontSize: 13, color: "var(--mute)" }}>{p.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

/* ---------- Tweaks ---------- */
function TweaksPanel({ tweaks, setTweaks, open, onClose }) {
  if (!open) return null;
  const set = (k, v) => {
    const next = { ...tweaks, [k]: v };
    setTweaks(next);
    window.parent?.postMessage({ type: "__edit_mode_set_keys", edits: { [k]: v } }, "*");
  };
  const swatches = [
    { k: "indigo", c: "#5b4bff" },
    { k: "pink", c: "#ff5fa2" },
    { k: "tangerine", c: "#ff8a46" },
    { k: "mint", c: "#34c285" }
  ];
  return (
    <div style={{
      position: "fixed", right: 24, bottom: 24, width: 300, zIndex: 70,
      background: "var(--surface)", border: "2px solid var(--ink)", borderRadius: 18,
      boxShadow: "0 8px 0 var(--ink), 0 30px 80px rgba(23,20,39,0.25)",
      padding: 20, fontSize: 13, animation: "slideUp 220ms ease both", lineHeight: 1.6
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <IconSliders size={16} stroke="var(--indigo)" />
          <span className="display" style={{ fontSize: 18 }}>Tweaks</span>
        </div>
        <button onClick={onClose} style={{ background: "transparent", border: "none", color: "var(--mute)", cursor: "pointer" }}>
          <IconX size={16} />
        </button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <TweakRow label="Button color">
          <div style={{ display: "flex", gap: 8 }}>
            {swatches.map(o => (
              <button key={o.k} onClick={() => set("accent", o.k)} title={o.k}
                style={{
                  width: 30, height: 30, borderRadius: 10,
                  background: o.c,
                  border: tweaks.accent === o.k ? "3px solid var(--ink)" : "3px solid transparent",
                  cursor: "pointer", transition: "all 160ms ease"
                }} />
            ))}
          </div>
        </TweakRow>

        <TweakRow label="Density">
          <div style={{ display: "flex", gap: 6 }}>
            {["cozy","airy"].map(d => (
              <button key={d} onClick={() => set("density", d)} style={{
                flex: 1, padding: "7px 10px", borderRadius: 8,
                background: tweaks.density === d ? "var(--ink)" : "var(--bg-2)",
                border: `2px solid ${tweaks.density === d ? "var(--ink)" : "var(--line)"}`,
                color: tweaks.density === d ? "#fff" : "var(--ink)",
                fontSize: 12, cursor: "pointer", textTransform: "capitalize", fontWeight: 600
              }}>{d}</button>
            ))}
          </div>
        </TweakRow>

        <TweakRow label="Jump to attempt">
          <div style={{ display: "flex", gap: 6 }}>
            {[1,2,3].map(n => (
              <button key={n} onClick={() => set("demoAttempt", n)} style={{
                flex: 1, padding: "7px 10px", borderRadius: 8,
                background: tweaks.demoAttempt === n ? "var(--cyan)" : "var(--bg-2)",
                border: `2px solid ${tweaks.demoAttempt === n ? "var(--cyan-2)" : "var(--line)"}`,
                color: tweaks.demoAttempt === n ? "#003944" : "var(--ink)",
                fontSize: 13, cursor: "pointer", fontFamily: "'JetBrains Mono', monospace", fontWeight: 700
              }}>{n}</button>
            ))}
          </div>
        </TweakRow>

        <TweakRow label="Background grid">
          <Toggle on={tweaks.showGrid} onChange={(v) => set("showGrid", v)} />
        </TweakRow>

        <TweakRow label="Ad placeholders">
          <Toggle on={tweaks.showAds} onChange={(v) => set("showAds", v)} />
        </TweakRow>
      </div>
    </div>
  );
}
function TweakRow({ label, children }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
      <span className="mono" style={{ fontSize: 11, color: "var(--mute)", textTransform: "uppercase", letterSpacing: "0.14em", fontWeight: 700 }}>{label}</span>
      {children}
    </div>
  );
}
function Toggle({ on, onChange }) {
  return (
    <button onClick={() => onChange(!on)} style={{
      width: 42, height: 24, borderRadius: 999,
      background: on ? "var(--indigo)" : "#e4d5b3",
      border: "2px solid var(--ink)",
      position: "relative", cursor: "pointer", transition: "all 200ms ease", padding: 0
    }}>
      <span style={{
        position: "absolute", top: 1, left: on ? 19 : 1,
        width: 18, height: 18, borderRadius: 999,
        background: "#fff", border: "1.5px solid var(--ink)",
        transition: "left 200ms ease"
      }}/>
    </button>
  );
}

/* ---------- Main App ---------- */
function App() {
  const [tweaks, setTweaks] = useState(window.TRIVIA_TWEAKS);
  const [tweaksOpen, setTweaksOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem("tw_apikey") || "");

  const init = () => ({
    attempt: 1, maxAttempts: 3,
    words: ["", "", ""],
    committedWords: null,
    editingIndex: null,
    hints: {},
    state: "idle",   // idle | loading | revealed | done
    outcome: null
  });
  const [game, setGame] = useState(() => {
    try {
      const raw = localStorage.getItem("tw_game");
      if (raw) return JSON.parse(raw);
    } catch {}
    return init();
  });
  const [toast, setToast] = useState(null);
  const [shake, setShake] = useState(false);

  useEffect(() => { try { localStorage.setItem("tw_game", JSON.stringify(game)); } catch {} }, [game]);
  useEffect(() => { localStorage.setItem("tw_apikey", apiKey); }, [apiKey]);

  useEffect(() => {
    const handler = (e) => {
      if (e.data?.type === "__activate_edit_mode") setTweaksOpen(true);
      if (e.data?.type === "__deactivate_edit_mode") setTweaksOpen(false);
    };
    window.addEventListener("message", handler);
    window.parent?.postMessage({ type: "__edit_mode_available" }, "*");
    return () => window.removeEventListener("message", handler);
  }, []);

  useEffect(() => {
    const target = tweaks.demoAttempt;
    if (!target) return;
    if (target === game.attempt && (target !== 1 || Object.keys(game.hints).length === 0) && game.state !== "idle") {
      if (!(target > 1 && game.state === "revealed")) return;
    }
    const demo = {
      attempt: target,
      maxAttempts: 3,
      words: target === 1 ? ["", "", ""]
        : target === 2 ? ["network", "global", "protocol"]
        : ["network", "worldwide", "protocol"],
      committedWords: target === 1 ? null : (target === 2 ? ["network","global","information"] : ["network","global","protocol"]),
      editingIndex: target === 1 ? null : (target === 2 ? 2 : 1),
      hints: target === 1 ? {}
        : target === 2 ? { 1: SAMPLE_HINTS[1] }
        : { 1: SAMPLE_HINTS[1], 2: SAMPLE_HINTS[2], 3: SAMPLE_HINTS[3] },
      state: target === 1 ? "idle" : "revealed",
      outcome: null
    };
    setGame(demo);
    // eslint-disable-next-line
  }, [tweaks.demoAttempt]);

  const accentMap = { indigo: "#5b4bff", pink: "#ff5fa2", tangerine: "#ff8a46", mint: "#34c285" };
  const accentColor = accentMap[tweaks.accent] || "#5b4bff";

  const density = tweaks.density === "cozy"
    ? { pad: 20, gap: 18, input: 60, sectionGap: 20 }
    : { pad: 28, gap: 26, input: 68, sectionGap: 28 };

  const currentAttempt = game.attempt;
  const locksActive = currentAttempt > 1 && game.committedWords;
  const editingIndex = game.editingIndex;

  const canEdit = (i) => {
    if (game.state === "loading" || game.outcome) return false;
    if (game.state === "done") return false;
    if (currentAttempt === 1) return true;
    if (!locksActive) return true;
    if (editingIndex === null) return true;
    return i === editingIndex;
  };

  const handleChange = (i, value) => {
    const clean = value.replace(/\s+/g, "");
    setGame(g => {
      if (currentAttempt > 1 && g.committedWords) {
        if (g.editingIndex === null) {
          if (clean !== g.committedWords[i]) {
            return { ...g, words: g.words.map((w, idx) => idx === i ? clean : w), editingIndex: i };
          }
        } else if (g.editingIndex !== i) {
          setToast({ kind: "warn", msg: `Only one word can change per attempt — unlock field ${g.editingIndex + 1} first.` });
          setShake(true); setTimeout(() => setShake(false), 320);
          return g;
        }
      }
      return { ...g, words: g.words.map((w, idx) => idx === i ? clean : w) };
    });
  };

  const resetEditingIndex = () => {
    setGame(g => g.committedWords
      ? { ...g, editingIndex: null, words: [...g.committedWords] }
      : g);
  };

  const submit = () => {
    if (game.words.some(w => !w.trim())) {
      setToast({ kind: "warn", msg: "All three words are required." });
      setShake(true); setTimeout(() => setShake(false), 320);
      return;
    }
    if (currentAttempt > 1 && game.committedWords && arraysEqual(game.words, game.committedWords)) {
      setToast({ kind: "warn", msg: "Change exactly one word to refine your search." });
      return;
    }
    setGame(g => ({ ...g, state: "loading" }));
    setTimeout(() => {
      setGame(g => {
        const next = { ...g };
        next.hints = { ...g.hints, [g.attempt]: SAMPLE_HINTS[g.attempt] };
        next.state = "revealed";
        return next;
      });
    }, 900);
  };

  const advance = () => {
    setGame(g => {
      if (g.attempt >= g.maxAttempts) return { ...g, state: "done" };
      return {
        ...g, attempt: g.attempt + 1,
        committedWords: [...g.words],
        editingIndex: null, state: "idle"
      };
    });
  };

  const resetGame = () => setGame(init());

  const remaining = Math.max(0, game.maxAttempts - (game.attempt - 1) - (game.state === "revealed" || game.state === "done" ? 1 : 0));

  useEffect(() => {
    document.body.classList.toggle("grid", !!tweaks.showGrid);
  }, [tweaks.showGrid]);

  return (
    <div style={{
      maxWidth: 860, margin: "0 auto",
      padding: "36px 24px 100px",
      display: "flex", flexDirection: "column", gap: density.sectionGap
    }}>
      {/* Header */}
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <LogoMark accent={accentColor} />
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.3 }}>
            <span className="mono" style={{
              fontSize: 10, color: "var(--mute)", letterSpacing: "0.3em", textTransform: "uppercase", fontWeight: 700
            }}>v 1.0 · beta</span>
            <span className="display" style={{ fontSize: 26 }}>
              Trivia <span style={{ color: accentColor, fontStyle: "italic" }}>Whisperer</span>
            </span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <HeaderChip>
            <IconBook size={13} stroke="var(--mute)" />
            <span>Wiki corpus</span>
            <span style={{ width: 8, height: 8, borderRadius: 999, background: "var(--mint)", boxShadow: "0 0 10px var(--mint)" }} />
          </HeaderChip>
          <button onClick={() => setSettingsOpen(true)} style={iconBtn()}>
            <IconGear size={18} stroke="var(--ink)" />
          </button>
        </div>
      </header>

      {/* Leaderboard */}
      {tweaks.showAds && <AdSlot label="top_leaderboard" w={728} h={90} note="728 × 90 · above-the-fold banner" />}

      {/* Headline */}
      <div style={{ textAlign: "center", padding: "12px 0 6px" }}>
        <Eyebrow>A gamified hint engine</Eyebrow>
        <h1 className="display" style={{
          margin: "14px 0 12px", fontSize: 52, lineHeight: 1.08,
          color: "var(--ink)"
        }}>
          Three words to{" "}
          <span style={{
            background: `linear-gradient(135deg, ${accentColor} 0%, var(--pink) 100%)`,
            WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
            fontStyle: "italic"
          }}>unlock the truth.</span>
        </h1>
        <p style={{
          margin: "0 auto", maxWidth: 560,
          color: "var(--ink-2)", fontSize: 16, lineHeight: 1.8
        }}>
          Summon a hint with three keywords. You have three refinements before the scholar reveals the answer.
        </p>
      </div>

      {/* Tracker */}
      <section style={panel(density.pad)}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
          <Stepper attempt={game.attempt} accent={accentColor} />
          <TriesBadge remaining={remaining} />
        </div>
        <HintBanner attempt={game.attempt} state={game.state} outcome={game.outcome} />
      </section>

      {/* Inputs */}
      <section style={panel(density.pad)}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22, flexWrap: "wrap", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 30, height: 30, borderRadius: 10,
              background: "var(--indigo)", color: "#fff",
              display: "grid", placeItems: "center", fontSize: 13, fontWeight: 800,
              fontFamily: "'JetBrains Mono', monospace",
              boxShadow: "0 4px 0 var(--indigo-2)"
            }}>3</div>
            <div style={{ lineHeight: 1.5 }}>
              <div className="display" style={{ fontSize: 20 }}>The Input Trinity</div>
              <div className="mono" style={{ fontSize: 11, color: "var(--mute)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600, marginTop: 2 }}>
                one word per field · no spaces
              </div>
            </div>
          </div>

          {locksActive && editingIndex !== null && (
            <button onClick={resetEditingIndex} style={{
              background: "var(--surface)", border: "2px solid var(--line-2)",
              color: "var(--ink-2)", borderRadius: 10, padding: "8px 14px",
              fontSize: 13, fontWeight: 600, cursor: "pointer",
              display: "flex", alignItems: "center", gap: 8, lineHeight: 1.5
            }}>
              <IconRefresh size={14} /> Undo change
            </button>
          )}
        </div>

        <div className={shake ? "shake" : ""} style={{
          display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14
        }}>
          {[0,1,2].map(i => (
            <InputCell key={i}
              index={i}
              value={game.words[i]}
              onChange={(v) => handleChange(i, v)}
              locked={!canEdit(i)}
              active={currentAttempt > 1 && editingIndex === i}
              accent={accentColor}
              height={density.input}
            />
          ))}
        </div>

        <div style={{ marginTop: 22 }}>
          <SeekButton
            onClick={submit}
            disabled={game.state === "loading" || game.state === "done" || !!game.outcome}
            loading={game.state === "loading"}
            label={buttonLabel(game)}
            accent={accentColor}
          />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 18, flexWrap: "wrap" }}>
          <Legend dot="var(--cyan)" label="Editable" />
          <Legend dot="#cbbd9a" icon={<IconLock size={11} stroke="#7a7296" />} label="Locked" />
          <Legend dot="var(--mint)" label="Committed" />
        </div>
      </section>

      {/* Hint */}
      {(game.state === "revealed" || game.state === "done" || Object.keys(game.hints).length > 0) && (
        <HintCard
          hints={game.hints}
          attempt={game.attempt}
          state={game.state}
          outcome={game.outcome}
          onYes={() => setGame(g => ({ ...g, outcome: "yes", state: "done" }))}
          onNo={advance}
          onReset={resetGame}
          accent={accentColor}
        />
      )}

      {/* Banner ad */}
      {tweaks.showAds && <AdSlot label="hint_footer" w={728} h={120} note="responsive · 300 × 250 or 728 × 90" />}

      {tweaks.showAds && (
        <div className="mono" style={{
          fontSize: 11, color: "var(--mute)", textAlign: "center",
          letterSpacing: "0.1em", lineHeight: 1.8
        }}>
          ◇ desktop ≥ 1280 px renders a 160 × 600 skyscraper in the right gutter
        </div>
      )}

      {/* Footer */}
      <footer style={{
        marginTop: 20, paddingTop: 24, borderTop: "2px dashed var(--line-2)",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        color: "var(--mute)", fontSize: 13, flexWrap: "wrap", gap: 12, lineHeight: 1.8
      }}>
        <span>© Trivia Whisperer · An educational riddle engine.</span>
        <div style={{ display: "flex", gap: 20 }}>
          <a href="#" style={{ color: "var(--mute)", textDecoration: "none" }}>Privacy</a>
          <a href="#" style={{ color: "var(--mute)", textDecoration: "none" }}>Terms</a>
          <a href="#" style={{ color: "var(--mute)", textDecoration: "none" }}>Wikipedia</a>
        </div>
      </footer>

      {toast && <Toast kind={toast.kind} onClose={() => setToast(null)}>{toast.msg}</Toast>}
      <SettingsDrawer open={settingsOpen} onClose={() => setSettingsOpen(false)} apiKey={apiKey} setApiKey={setApiKey} />
      <TweaksPanel tweaks={tweaks} setTweaks={setTweaks} open={tweaksOpen} onClose={() => setTweaksOpen(false)} />
    </div>
  );
}

/* ---------- sub components ---------- */
function Eyebrow({ children }) {
  return (
    <span className="mono" style={{
      display: "inline-flex", alignItems: "center", gap: 8,
      padding: "8px 14px", borderRadius: 999,
      background: "#fff", border: "2px solid var(--ink)",
      color: "var(--ink)", fontSize: 11,
      textTransform: "uppercase", letterSpacing: "0.16em", fontWeight: 700,
      boxShadow: "0 4px 0 var(--ink)"
    }}>
      <span style={{ width: 8, height: 8, borderRadius: 999, background: "var(--pink)" }} />
      {children}
    </span>
  );
}

function LogoMark({ accent }) {
  return (
    <div style={{
      width: 52, height: 52, borderRadius: 16,
      background: "#fff",
      border: "2.5px solid var(--ink)",
      display: "grid", placeItems: "center",
      boxShadow: `5px 5px 0 var(--ink)`,
      position: "relative", flexShrink: 0
    }}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h10" />
      </svg>
      <span style={{
        position: "absolute", right: -6, top: -6,
        width: 16, height: 16, borderRadius: 999,
        background: "var(--gold)", border: "2px solid var(--ink)"
      }}/>
    </div>
  );
}
function HeaderChip({ children }) {
  return (
    <div className="mono" style={{
      display: "flex", alignItems: "center", gap: 8,
      padding: "8px 12px", borderRadius: 999,
      background: "#fff", border: "1.5px solid var(--line-2)",
      fontSize: 11, color: "var(--ink-2)", fontWeight: 600, letterSpacing: "0.04em"
    }}>{children}</div>
  );
}
function iconBtn() {
  return {
    width: 44, height: 44, borderRadius: 12,
    background: "#fff", border: "2px solid var(--ink)",
    color: "var(--ink)", cursor: "pointer", display: "grid", placeItems: "center",
    boxShadow: "0 4px 0 var(--ink)", transition: "all 160ms ease"
  };
}
function panel(pad) {
  return {
    background: "var(--surface)",
    border: "2px solid var(--ink)",
    borderRadius: 20,
    padding: pad,
    boxShadow: "0 6px 0 var(--ink), 0 30px 60px -30px rgba(23,20,39,0.25)",
    lineHeight: 1.7
  };
}

function HintBanner({ attempt, state, outcome }) {
  let text, bg, fg;
  if (outcome === "yes") {
    text = "Answer confirmed. The scholar rests."; bg = "#e0f6e9"; fg = "#14623e";
  } else if (state === "done") {
    text = "Three attempts spent. Reset to try another topic."; bg = "#fff4c7"; fg = "#6b4400";
  } else if (attempt === 1) {
    text = "Three words to unlock the truth."; bg = "#eef0ff"; fg = "#3d2cd9";
  } else if (attempt === 2) {
    text = "Careful now. You can only swap one word to refine your search."; bg = "#fff4c7"; fg = "#6b4400";
  } else {
    text = "The final clue. Use your edit wisely."; bg = "#ffe3ec"; fg = "#9e1f54";
  }
  return (
    <div style={{
      marginTop: 22, paddingTop: 22,
      borderTop: "2px dashed var(--line-2)",
      display: "flex", alignItems: "center", gap: 14
    }}>
      <span style={{
        padding: "8px 14px", borderRadius: 10,
        background: bg, color: fg,
        fontSize: 14, fontWeight: 600, lineHeight: 1.6,
        display: "inline-flex", alignItems: "center", gap: 10
      }}>
        <span style={{ fontSize: 16, lineHeight: 1 }}>›</span>
        {text}
      </span>
    </div>
  );
}

function InputCell({ index, value, onChange, locked, active, accent, height }) {
  const ref = useRef(null);
  const borderColor = active ? "var(--cyan-2)"
    : locked ? "var(--line-2)"
    : "var(--ink)";
  const bg = locked ? "#f8f1de" : "#fff";
  return (
    <div style={{ position: "relative", paddingTop: 10 }}>
      <div className="mono" style={{
        position: "absolute", top: 0, left: 14,
        padding: "2px 8px", background: active ? "var(--cyan)" : "#fff",
        border: `1.5px solid ${active ? "var(--cyan-2)" : "var(--ink)"}`,
        borderRadius: 6,
        fontSize: 10, color: active ? "#003944" : "var(--ink)",
        letterSpacing: "0.16em", textTransform: "uppercase", fontWeight: 800,
        zIndex: 2
      }}>
        Word {index + 1}
      </div>
      <div className={active ? "pulse-active" : ""} style={{
        position: "relative",
        height,
        borderRadius: 14,
        background: bg,
        border: `2.5px solid ${borderColor}`,
        boxShadow: active
          ? "0 6px 0 var(--cyan-2)"
          : locked ? "none"
          : "0 4px 0 var(--ink)",
        transition: "all 200ms ease",
        display: "flex", alignItems: "center"
      }}>
        <input
          ref={ref}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={locked}
          placeholder={["glass","sand","light"][index]}
          style={{
            width: "100%", height: "100%",
            background: "transparent", border: "none",
            padding: "0 48px 0 18px",
            fontSize: 18, fontWeight: 700,
            color: locked ? "var(--mute)" : "var(--ink)",
            fontFamily: "'Inter', sans-serif",
            outline: "none", lineHeight: 1.5,
            letterSpacing: "-0.01em"
          }}
        />
        <div style={{
          position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)",
          display: "flex", alignItems: "center", gap: 6
        }}>
          {locked ? <IconLock size={16} stroke="var(--mute)" /> :
            active ? <span className="mono" style={{
              fontSize: 10, color: "var(--cyan-2)",
              textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 800
            }}>edit</span>
            : <span style={{
              width: 8, height: 8, borderRadius: 999, background: "var(--mint)"
            }}/>}
        </div>
      </div>
    </div>
  );
}

function Legend({ dot, icon, label }) {
  return (
    <div className="mono" style={{
      display: "flex", alignItems: "center", gap: 8, fontSize: 11,
      color: "var(--ink-2)", textTransform: "uppercase",
      letterSpacing: "0.14em", fontWeight: 700
    }}>
      {icon || <span style={{ width: 10, height: 10, borderRadius: 3, background: dot, border: "1.5px solid var(--ink)" }} />}
      {label}
    </div>
  );
}

function buttonLabel(game) {
  if (game.state === "loading") return "Consulting the scholar…";
  if (game.state === "done") return "Three attempts spent";
  if (game.outcome === "yes") return "Answer confirmed";
  if (game.attempt === 1) return "Seek Wisdom";
  if (game.attempt === 2) return "Refine the Query";
  return "Reveal the Truth";
}

function SeekButton({ onClick, disabled, loading, label, accent }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{
      width: "100%", height: 64, borderRadius: 16,
      background: disabled ? "#c8c2df" : accent,
      border: "2.5px solid var(--ink)",
      color: "#fff",
      cursor: disabled ? "not-allowed" : "pointer",
      fontSize: 17, fontWeight: 800, letterSpacing: "-0.01em",
      display: "flex", alignItems: "center", justifyContent: "center", gap: 12,
      boxShadow: disabled ? "0 2px 0 #8c86ab" : "0 6px 0 var(--ink), 0 18px 40px -12px rgba(91,75,255,0.5)",
      transition: "all 180ms ease",
      opacity: disabled ? 0.75 : 1,
      position: "relative", lineHeight: 1.3,
      fontFamily: "'Inter', sans-serif"
    }}
    onMouseDown={(e) => !disabled && (e.currentTarget.style.transform = "translateY(3px)", e.currentTarget.style.boxShadow = "0 3px 0 var(--ink)")}
    onMouseUp={(e) => !disabled && (e.currentTarget.style.transform = "", e.currentTarget.style.boxShadow = "0 6px 0 var(--ink), 0 18px 40px -12px rgba(91,75,255,0.5)")}
    onMouseLeave={(e) => !disabled && (e.currentTarget.style.transform = "", e.currentTarget.style.boxShadow = "0 6px 0 var(--ink), 0 18px 40px -12px rgba(91,75,255,0.5)")}
    >
      {loading ? <Spinner /> : <IconSparkles size={18} />}
      <span>{label}</span>
      {!loading && !disabled && <IconArrowRight size={18} />}
    </button>
  );
}
function Spinner() {
  return (
    <span style={{
      width: 16, height: 16, borderRadius: 999,
      border: "2.5px solid rgba(255,255,255,0.35)",
      borderTopColor: "#fff",
      animation: "spin 0.8s linear infinite",
      display: "inline-block"
    }}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </span>
  );
}

function HintCard({ hints, attempt, state, outcome, onYes, onNo, onReset, accent }) {
  const tabs = Object.keys(hints).map(Number).sort();
  const latest = tabs[tabs.length - 1];
  const [active, setActive] = useState(latest);
  useEffect(() => setActive(latest), [latest]);
  const display = hints[active];
  if (!display) return null;

  return (
    <section className="slide-up" style={{
      background: "linear-gradient(180deg, #fffaee 0%, #fff 60%)",
      border: "2.5px solid var(--ink)",
      borderRadius: 22,
      padding: 30,
      boxShadow: "0 8px 0 var(--ink), 0 40px 80px -30px rgba(23,20,39,0.25)",
      position: "relative", lineHeight: 1.8
    }}>
      {/* Gold ribbon corner */}
      <div style={{
        position: "absolute", top: -12, right: 24,
        background: "var(--gold)", color: "#5c3700",
        border: "2.5px solid var(--ink)", borderRadius: 10,
        padding: "6px 12px", fontFamily: "'JetBrains Mono', monospace",
        fontSize: 11, fontWeight: 800, letterSpacing: "0.14em", textTransform: "uppercase",
        boxShadow: "0 4px 0 var(--ink)", lineHeight: 1.4
      }}>Scroll · 0{active}</div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{
            width: 46, height: 46, borderRadius: 14,
            background: "var(--gold)",
            border: "2.5px solid var(--ink)",
            display: "grid", placeItems: "center",
            boxShadow: "0 4px 0 var(--ink)"
          }}>
            <IconScroll size={22} stroke="#5c3700" />
          </div>
          <div style={{ lineHeight: 1.4 }}>
            <div className="mono" style={{ fontSize: 11, color: "var(--gold-2)", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 800 }}>
              Persona · {display.label}
            </div>
            <div className="display" style={{ fontSize: 24, marginTop: 2 }}>{display.title}</div>
          </div>
        </div>

        {tabs.length > 1 && (
          <div style={{ display: "flex", gap: 8 }}>
            {tabs.map(t => (
              <button key={t} onClick={() => setActive(t)} className="mono" style={{
                padding: "8px 14px", borderRadius: 999,
                background: active === t ? "var(--ink)" : "#fff",
                border: `2px solid var(--ink)`,
                color: active === t ? "#fff" : "var(--ink)",
                fontSize: 11, fontWeight: 700, letterSpacing: "0.08em",
                cursor: "pointer", transition: "all 160ms ease",
                boxShadow: active === t ? "0 2px 0 var(--ink-2)" : "0 3px 0 var(--ink)"
              }}>
                0{t} · {hints[t].label.split(" ")[0]}
              </button>
            ))}
          </div>
        )}
      </div>

      <div style={{ fontSize: 14, color: "var(--mute)", marginTop: 10, lineHeight: 1.7 }}>{display.subtitle}</div>

      <div style={{
        marginTop: 22, display: "flex", flexDirection: "column", gap: 20,
        fontSize: 16, lineHeight: 1.9, color: "var(--ink)", textWrap: "pretty"
      }}>
        {display.body.map((p, i) => (
          <p key={i} style={{ margin: 0 }}>
            {i === 0 && (
              <span className="display" style={{
                float: "left", fontSize: 56, lineHeight: 0.9,
                marginRight: 14, marginTop: 6, color: accent,
                fontStyle: "italic"
              }}>{p[0]}</span>
            )}
            {i === 0 ? p.slice(1) : p}
          </p>
        ))}
      </div>

      <div style={{
        marginTop: 28, paddingTop: 24, borderTop: "2px dashed var(--line-2)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        flexWrap: "wrap", gap: 14
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, lineHeight: 1.7 }}>
          <IconEye size={15} stroke="var(--ink-2)" />
          <span style={{ fontSize: 14, color: "var(--ink-2)", fontWeight: 500 }}>
            {outcome === "yes"
              ? "Glad we could help."
              : state === "done"
                ? "No more attempts. Reset to try another topic."
                : "Is this what you were looking for?"}
          </span>
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {outcome !== "yes" && state !== "done" && (
            <>
              <button onClick={onYes} style={answerBtn("ok")}>
                <IconCheck size={15} /> Yes, got it
              </button>
              <button onClick={onNo} style={answerBtn("no")}>
                <IconRefresh size={15} /> No — try again
              </button>
            </>
          )}
          {(outcome === "yes" || state === "done") && (
            <button onClick={onReset} style={answerBtn("reset")}>
              <IconRefresh size={15} /> Reset game
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
function answerBtn(kind) {
  const base = {
    display: "inline-flex", alignItems: "center", gap: 8,
    padding: "10px 18px", borderRadius: 12, fontSize: 14, fontWeight: 700,
    cursor: "pointer", transition: "all 160ms ease",
    border: "2px solid var(--ink)", lineHeight: 1.4,
    fontFamily: "'Inter', sans-serif"
  };
  if (kind === "ok") return { ...base, background: "var(--mint)", color: "#083c23", boxShadow: "0 4px 0 var(--ink)" };
  if (kind === "no") return { ...base, background: "var(--pink)", color: "#fff", boxShadow: "0 4px 0 var(--ink)" };
  return { ...base, background: "#fff", color: "var(--ink)", boxShadow: "0 4px 0 var(--ink)" };
}

/* ---------- helpers ---------- */
function arraysEqual(a, b) {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
