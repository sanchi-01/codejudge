import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

// ── helpers ───────────────────────────────────────────────────────────────────
function useCountUp(target, duration = 1200, delay = 300) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!target) return;
    const t = setTimeout(() => {
      let start = null;
      const step = (ts) => {
        if (!start) start = ts;
        const p = Math.min((ts - start) / duration, 1);
        setVal(Math.round(p * target));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, delay);
    return () => clearTimeout(t);
  }, [target]);
  return val;
}

function countToLevel(count) {
  if (count === 0) return 0;
  if (count === 1) return 1;
  if (count === 2) return 2;
  if (count <= 4) return 3;
  return 4;
}

// ── theme ─────────────────────────────────────────────────────────────────────
function th(dark) {
  return {
    page:     dark ? "#020617" : "#f1f5f9",
    card:     dark ? "#0f172a" : "#ffffff",
    border:   dark ? "#1e293b" : "#e2e8f0",
    text:     dark ? "#e2e8f0" : "#111827",
    muted:    dark ? "#94a3b8" : "#6b7280",
    faint:    dark ? "#475569" : "#9ca3af",
    dim:      dark ? "#334155" : "#cbd5e1",
    track:    dark ? "#1e293b" : "#e2e8f0",
    pill:     dark ? "#020617" : "#f1f5f9",
    avatar:   dark ? "#0f172a" : "#f1f5f9",
    input:    dark ? "#020617" : "#f9fafb",
  };
}

// ── sub-components ────────────────────────────────────────────────────────────
function StatCard({ label, value, sub, color, dark }) {
  const t = th(dark);
  return (
    <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 12, padding: "14px 16px", transition: "background 0.3s, border-color 0.3s" }}>
      <div style={{ fontSize: 11, color: t.faint, fontFamily: "'Space Mono',monospace", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 800, lineHeight: 1, fontFamily: "'Space Mono',monospace", color }}>{value}</div>
      <div style={{ fontSize: 11, color: t.dim, marginTop: 3 }}>{sub}</div>
    </div>
  );
}

function ProgressRing({ pct, color, label, sublabel, r = 32 }) {
  const [offset, setOffset] = useState(2 * Math.PI * r);
  const circ = 2 * Math.PI * r;
  useEffect(() => {
    const id = setTimeout(() => setOffset(circ * (1 - pct / 100)), 400);
    return () => clearTimeout(id);
  }, [pct]);
  const size = (r + 10) * 2;
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} style={{ flexShrink: 0 }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#1e293b" strokeWidth="6" />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="6" strokeLinecap="round"
        strokeDasharray={circ} strokeDashoffset={offset}
        style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%", transition: "stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)" }} />
      <text x="50%" y="45%" textAnchor="middle" dominantBaseline="middle" fill={color} style={{ fontFamily: "'Space Mono',monospace", fontWeight: 700, fontSize: 13 }}>{label}</text>
      <text x="50%" y="60%" textAnchor="middle" dominantBaseline="middle" fill="#475569" style={{ fontFamily: "'Space Mono',monospace", fontSize: 9 }}>{sublabel}</text>
    </svg>
  );
}

function DiffBar({ name, count, max, color, dark }) {
  const [w, setW] = useState(0);
  const t = th(dark);
  useEffect(() => {
    const id = setTimeout(() => setW(max > 0 ? Math.round((count / max) * 100) : 0), 450);
    return () => clearTimeout(id);
  }, [count, max]);
  return (
    <div style={{ display: "flex", alignItems: "center", marginBottom: 9 }}>
      <span style={{ fontSize: 10, color: t.muted, fontFamily: "'Space Mono',monospace", textTransform: "uppercase", letterSpacing: "0.5px", minWidth: 46 }}>{name}</span>
      <div style={{ flex: 1, height: 5, background: t.track, borderRadius: 3, margin: "0 10px", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${w}%`, background: color, borderRadius: 3, transition: "width 1.2s cubic-bezier(0.4,0,0.2,1)" }} />
      </div>
      <span style={{ fontSize: 11, fontFamily: "'Space Mono',monospace", color: t.muted, minWidth: 24, textAlign: "right" }}>{count}</span>
    </div>
  );
}

function SkillBar({ name, pct, color, dark }) {
  const [w, setW] = useState(0);
  const t = th(dark);
  useEffect(() => {
    const id = setTimeout(() => setW(pct), 500);
    return () => clearTimeout(id);
  }, [pct]);
  return (
    <div style={{ marginBottom: 11 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: t.muted, fontFamily: "'Space Mono',monospace", marginBottom: 4 }}>
        <span>{name}</span><span>{pct}%</span>
      </div>
      <div style={{ height: 6, background: t.track, borderRadius: 4, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${w}%`, background: color, borderRadius: 4, transition: "width 1.4s cubic-bezier(0.4,0,0.2,1)" }} />
      </div>
    </div>
  );
}

function HeatmapCell({ count }) {
  const lvl     = countToLevel(count);
  const colors  = ["#0f1b12", "#14532d", "#166534", "#15803d", "#22c55e"];
  const borders = ["#1a2e1d", "#16a34a33", "#22c55e44", "#22c55e66", "#4ade8088"];
  return (
    <div
      title={`${count} submission${count !== 1 ? "s" : ""}`}
      style={{ aspectRatio: "1", borderRadius: 2, background: colors[lvl], border: `1px solid ${borders[lvl]}`, transition: "transform 0.15s", cursor: "default" }}
      onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.5)"; e.currentTarget.style.zIndex = 2; e.currentTarget.style.position = "relative"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.zIndex = ""; e.currentTarget.style.position = ""; }}
    />
  );
}

const DIFF_COLOR = { Easy: "#22c55e", Medium: "#eab308", Hard: "#ef4444" };
const DIFF_BG    = { Easy: "rgba(34,197,94,0.1)", Medium: "rgba(234,179,8,0.1)", Hard: "rgba(239,68,68,0.1)" };

// ── main ──────────────────────────────────────────────────────────────────────
export default function Profile({ darkMode, setDarkMode }) {
  const [data, setData]   = useState(null);
  const [error, setError] = useState(null);

  const t = th(darkMode);

  useEffect(() => {
    fetch("http://localhost:5000/api/problems/me", {
      headers: { Authorization: localStorage.getItem("token") }
    })
      .then(r => r.json())
      .then(d => { 
        if (d.error) throw new Error(d.error); 
        setData(d); 
      })
      .catch(err => setError(err.message));
  }, []);

  // UPDATED LOGIC: Extract values from the solvedProblems array
  const solvedArray  = data?.solvedProblems || [];
  const totalSolved  = solvedArray.length;
  const streak       = data?.currentStreak ?? 0;
  const totalActive  = data?.totalActiveDays ?? 0;
  
  // Calculate breakdown manually if backend doesn't provide it
  const diff = data?.difficultyBreakdown ?? {
    Easy: solvedArray.filter(p => p.difficulty === 'Easy').length,
    Medium: solvedArray.filter(p => p.difficulty === 'Medium').length,
    Hard: solvedArray.filter(p => p.difficulty === 'Hard').length
  };

  const overallPct   = Math.min(Math.round((totalSolved / 45) * 100), 100);
  const heatmap      = data?.heatmap ?? Array(364).fill({ date: "", count: 0 });
  const recentSolved = data?.recentSolved ?? [];

  const animSolved = useCountUp(totalSolved, 1200, 300);
  const animStreak = useCountUp(streak, 900, 300);
  const animActive = useCountUp(totalActive, 1000, 300);

  const initials = data?.name
    ? data.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase()
    : "??";

  if (error) return (
    <div style={{ background: t.page, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: "'Space Mono',monospace", color: "#ef4444", fontSize: 13 }}>ERROR: {error}</div>
    </div>
  );

  if (!data) return (
    <>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <div style={{ background: t.page, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.3s" }}>
        <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}`}</style>
        <div style={{ fontFamily: "'Space Mono',monospace", color: "#22c55e", fontSize: 13, letterSpacing: 2 }}>
          <span style={{ animation: "blink 1s infinite" }}>▋</span> LOADING PROFILE...
        </div>
      </div>
    </>
  );

  const card = { background: t.card, border: `1px solid ${t.border}`, borderRadius: 14, padding: 18, transition: "background 0.3s, border-color 0.3s" };
  const cardTitle = { fontSize: 11, color: t.faint, fontFamily: "'Space Mono',monospace", textTransform: "uppercase", letterSpacing: 1, marginBottom: 14 };
  const pill = { background: t.pill, border: `1px solid ${t.border}`, borderRadius: 20, padding: "4px 12px", fontSize: 11, color: t.faint, fontFamily: "'Space Mono',monospace" };

  return (
    <>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <style>{fonts + keyframes}</style>

      <div style={{ background: t.page, minHeight: "100vh", padding: "30px 28px", color: t.text, fontFamily: "'Syne',sans-serif", position: "relative", overflow: "hidden", transition: "background 0.3s, color 0.3s" }}>

        <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(rgba(34,197,94,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(34,197,94,0.04) 1px,transparent 1px)`, backgroundSize: "32px 32px", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: -80, right: -80, width: 320, height: 320, background: "radial-gradient(circle,rgba(34,197,94,0.08) 0%,transparent 70%)", pointerEvents: "none" }} />

        <div style={{ position: "relative", zIndex: 1 }}>

          {/* HEADER */}
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 28, animation: "fadeUp 0.5s ease both" }}>
            <div style={{ position: "relative", width: 72, height: 72, flexShrink: 0 }}>
              <svg viewBox="0 0 72 72" width="72" height="72" style={{ position: "absolute", inset: 0, animation: "spin 6s linear infinite" }}>
                <circle cx="36" cy="36" r="32" fill="none" stroke={t.border} strokeWidth="2" />
                <circle cx="36" cy="36" r="32" fill="none" stroke="#22c55e" strokeWidth="2" strokeDasharray="8 6" strokeLinecap="round" />
              </svg>
              <div style={{ position: "absolute", inset: 8, background: t.avatar, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 800, color: "#22c55e", fontFamily: "'Space Mono',monospace", letterSpacing: -1, transition: "background 0.3s" }}>
                {initials}
              </div>
            </div>
            <div>
              <p style={{ fontSize: 22, fontWeight: 800, color: t.text, margin: "0 0 3px", transition: "color 0.3s" }}>{data.name}</p>
              <p style={{ fontSize: 13, color: t.muted, fontFamily: "'Space Mono',monospace", margin: "0 0 6px" }}>{data.email}</p>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5, background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.25)", borderRadius: 20, padding: "3px 10px", fontSize: 11, color: "#22c55e", fontFamily: "'Space Mono',monospace", fontWeight: 700 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", animation: "pulse 2s infinite", display: "inline-block" }} /> Active Coder
              </span>
            </div>
          </div>

          {/* STAT CARDS */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 20 }}>
            <StatCard label="Problems Solved" value={`${animSolved}/45`} sub="total accepted"  color="#22c55e" dark={darkMode} />
            <StatCard label="Current Streak"  value={`${animStreak}d`}  sub="days in a row"    color="#3b82f6" dark={darkMode} />
            <StatCard label="Active Days"     value={animActive}         sub="last 12 months"   color="#a855f7" dark={darkMode} />
          </div>

          {/* PROGRESS + GOALS */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>

            <div style={card}>
              <div style={cardTitle}>Completion by Difficulty</div>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <ProgressRing pct={overallPct} color="#22c55e" label={`${overallPct}%`} sublabel="overall" />
                <div style={{ flex: 1 }}>
                  <DiffBar name="Easy"   count={diff.Easy}   max={Math.max(diff.Easy, 1)}   color="#22c55e" dark={darkMode} />
                  <DiffBar name="Medium" count={diff.Medium} max={Math.max(diff.Medium, 1)} color="#eab308" dark={darkMode} />
                  <DiffBar name="Hard"   count={diff.Hard}   max={Math.max(diff.Hard, 1)}   color="#ef4444" dark={darkMode} />
                </div>
              </div>
              <div style={{ marginTop: 14, paddingTop: 12, borderTop: `1px solid ${t.border}`, fontSize: 11, color: t.faint, fontFamily: "'Space Mono',monospace" }}>
                Total submissions: <span style={{ color: t.muted }}>{data.totalSubmissions || totalSolved}</span>
              </div>
            </div>

            <div style={card}>
              <div style={cardTitle}>Progress toward goals</div>
              <SkillBar name="Total solved / 45"  pct={overallPct}                                                                   color="#22c55e" dark={darkMode} />
              <SkillBar name="Easy solved / 23"   pct={Math.min(Math.round((diff.Easy   / 23) * 100), 100)}             color="#22c55e" dark={darkMode} />
              <SkillBar name="Medium solved / 15" pct={Math.min(Math.round((diff.Medium / 15) * 100), 100)}             color="#eab308" dark={darkMode} />
              <SkillBar name="Hard solved / 7"    pct={Math.min(Math.round((diff.Hard   /  7) * 100), 100)}             color="#ef4444" dark={darkMode} />
              <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" }}>
                <div style={pill}>Current: <span style={{ color: "#22c55e", fontWeight: 700 }}>{data.currentStreak || 0}d</span></div>
                <div style={pill}>Longest: <span style={{ color: "#22c55e", fontWeight: 700 }}>{data.longestStreak || 0}d</span></div>
              </div>
            </div>
          </div>

          {/* HEATMAP */}
          <div style={{ ...card, marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
              <div style={cardTitle}>Submission Activity — Last 12 Months</div>
              <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <span style={{ fontSize: 10, color: t.faint, fontFamily: "'Space Mono',monospace" }}>less</span>
                {[0,1,2,3,4].map(l => (
                  <div key={l} style={{ width: 10, height: 10, borderRadius: 2, background: ["#0f1b12","#14532d","#166534","#15803d","#22c55e"][l] }} />
                ))}
                <span style={{ fontSize: 10, color: t.faint, fontFamily: "'Space Mono',monospace" }}>more</span>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(52, 1fr)", gap: 2 }}>
              {heatmap.map((cell, i) => (
                <HeatmapCell key={i} count={typeof cell === "object" ? cell.count : 0} />
              ))}
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
              <div style={pill}>Current streak: <span style={{ color: "#22c55e", fontWeight: 700 }}>{data.currentStreak || 0} days</span></div>
              <div style={pill}>Longest: <span style={{ color: "#22c55e", fontWeight: 700 }}>{data.longestStreak || 0} days</span></div>
              <div style={pill}>Active days: <span style={{ color: "#22c55e", fontWeight: 700 }}>{data.totalActiveDays || 0}</span></div>
            </div>
          </div>

          {/* RECENT SOLVED */}
          <div style={card}>
            <div style={cardTitle}>Recently Solved</div>
            {recentSolved.length === 0 && (
              <div style={{ fontSize: 13, color: t.faint, fontFamily: "'Space Mono',monospace" }}>No accepted submissions yet.</div>
            )}
            {recentSolved.map((r, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: i < recentSolved.length - 1 ? `1px solid ${t.border}` : "none" }}>
                <div style={{ width: 28, height: 28, borderRadius: 6, background: DIFF_BG[r.difficulty] ?? "rgba(100,116,139,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, flexShrink: 0 }}>✓</div>
                <span style={{ fontSize: 13, color: t.text, fontWeight: 600, flex: 1 }}>{r.title}</span>
                <span style={{ fontSize: 10, fontFamily: "'Space Mono',monospace", padding: "2px 8px", borderRadius: 10, fontWeight: 700, background: DIFF_BG[r.difficulty] ?? "rgba(100,116,139,0.1)", color: DIFF_COLOR[r.difficulty] ?? t.muted }}>{r.difficulty}</span>
                <span style={{ fontSize: 10, color: "#22c55e", fontFamily: "'Space Mono',monospace" }}>{r.status}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </>
  );
}

const fonts = `@import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;600;800&display=swap');`;

const keyframes = `
  @keyframes fadeUp { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
  @keyframes spin   { to{transform:rotate(360deg)} }
  @keyframes pulse  { 0%,100%{opacity:1} 50%{opacity:0.4} }
  @keyframes blink  { 0%,100%{opacity:1} 50%{opacity:0} }
`;
// import { useEffect, useState } from "react";
// import Navbar from "../components/Navbar";

// // ── helpers ───────────────────────────────────────────────────────────────────
// function useCountUp(target, duration = 1200, delay = 300) {
//   const [val, setVal] = useState(0);
//   useEffect(() => {
//     if (!target) return;
//     const t = setTimeout(() => {
//       let start = null;
//       const step = (ts) => {
//         if (!start) start = ts;
//         const p = Math.min((ts - start) / duration, 1);
//         setVal(Math.round(p * target));
//         if (p < 1) requestAnimationFrame(step);
//       };
//       requestAnimationFrame(step);
//     }, delay);
//     return () => clearTimeout(t);
//   }, [target]);
//   return val;
// }

// function countToLevel(count) {
//   if (count === 0) return 0;
//   if (count === 1) return 1;
//   if (count === 2) return 2;
//   if (count <= 4) return 3;
//   return 4;
// }

// // ── theme ─────────────────────────────────────────────────────────────────────
// function th(dark) {
//   return {
//     page:     dark ? "#020617" : "#f1f5f9",
//     card:     dark ? "#0f172a" : "#ffffff",
//     border:   dark ? "#1e293b" : "#e2e8f0",
//     text:     dark ? "#e2e8f0" : "#111827",
//     muted:    dark ? "#94a3b8" : "#6b7280",
//     faint:    dark ? "#475569" : "#9ca3af",
//     dim:      dark ? "#334155" : "#cbd5e1",
//     track:    dark ? "#1e293b" : "#e2e8f0",
//     pill:     dark ? "#020617" : "#f1f5f9",
//     avatar:   dark ? "#0f172a" : "#f1f5f9",
//     input:    dark ? "#020617" : "#f9fafb",
//   };
// }

// // ── sub-components ────────────────────────────────────────────────────────────
// function StatCard({ label, value, sub, color, dark }) {
//   const t = th(dark);
//   return (
//     <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 12, padding: "14px 16px", transition: "background 0.3s, border-color 0.3s" }}>
//       <div style={{ fontSize: 11, color: t.faint, fontFamily: "'Space Mono',monospace", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>{label}</div>
//       <div style={{ fontSize: 28, fontWeight: 800, lineHeight: 1, fontFamily: "'Space Mono',monospace", color }}>{value}</div>
//       <div style={{ fontSize: 11, color: t.dim, marginTop: 3 }}>{sub}</div>
//     </div>
//   );
// }

// function ProgressRing({ pct, color, label, sublabel, r = 32 }) {
//   const [offset, setOffset] = useState(2 * Math.PI * r);
//   const circ = 2 * Math.PI * r;
//   useEffect(() => {
//     const id = setTimeout(() => setOffset(circ * (1 - pct / 100)), 400);
//     return () => clearTimeout(id);
//   }, [pct]);
//   const size = (r + 10) * 2;
//   return (
//     <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} style={{ flexShrink: 0 }}>
//       <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#1e293b" strokeWidth="6" />
//       <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="6" strokeLinecap="round"
//         strokeDasharray={circ} strokeDashoffset={offset}
//         style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%", transition: "stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)" }} />
//       <text x="50%" y="45%" textAnchor="middle" dominantBaseline="middle" fill={color} style={{ fontFamily: "'Space Mono',monospace", fontWeight: 700, fontSize: 13 }}>{label}</text>
//       <text x="50%" y="60%" textAnchor="middle" dominantBaseline="middle" fill="#475569" style={{ fontFamily: "'Space Mono',monospace", fontSize: 9 }}>{sublabel}</text>
//     </svg>
//   );
// }

// function DiffBar({ name, count, max, color, dark }) {
//   const [w, setW] = useState(0);
//   const t = th(dark);
//   useEffect(() => {
//     const id = setTimeout(() => setW(max > 0 ? Math.round((count / max) * 100) : 0), 450);
//     return () => clearTimeout(id);
//   }, [count, max]);
//   return (
//     <div style={{ display: "flex", alignItems: "center", marginBottom: 9 }}>
//       <span style={{ fontSize: 10, color: t.muted, fontFamily: "'Space Mono',monospace", textTransform: "uppercase", letterSpacing: "0.5px", minWidth: 46 }}>{name}</span>
//       <div style={{ flex: 1, height: 5, background: t.track, borderRadius: 3, margin: "0 10px", overflow: "hidden" }}>
//         <div style={{ height: "100%", width: `${w}%`, background: color, borderRadius: 3, transition: "width 1.2s cubic-bezier(0.4,0,0.2,1)" }} />
//       </div>
//       <span style={{ fontSize: 11, fontFamily: "'Space Mono',monospace", color: t.muted, minWidth: 24, textAlign: "right" }}>{count}</span>
//     </div>
//   );
// }

// function SkillBar({ name, pct, color, dark }) {
//   const [w, setW] = useState(0);
//   const t = th(dark);
//   useEffect(() => {
//     const id = setTimeout(() => setW(pct), 500);
//     return () => clearTimeout(id);
//   }, [pct]);
//   return (
//     <div style={{ marginBottom: 11 }}>
//       <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: t.muted, fontFamily: "'Space Mono',monospace", marginBottom: 4 }}>
//         <span>{name}</span><span>{pct}%</span>
//       </div>
//       <div style={{ height: 6, background: t.track, borderRadius: 4, overflow: "hidden" }}>
//         <div style={{ height: "100%", width: `${w}%`, background: color, borderRadius: 4, transition: "width 1.4s cubic-bezier(0.4,0,0.2,1)" }} />
//       </div>
//     </div>
//   );
// }

// function HeatmapCell({ count }) {
//   const lvl     = countToLevel(count);
//   const colors  = ["#0f1b12", "#14532d", "#166534", "#15803d", "#22c55e"];
//   const borders = ["#1a2e1d", "#16a34a33", "#22c55e44", "#22c55e66", "#4ade8088"];
//   return (
//     <div
//       title={`${count} submission${count !== 1 ? "s" : ""}`}
//       style={{ aspectRatio: "1", borderRadius: 2, background: colors[lvl], border: `1px solid ${borders[lvl]}`, transition: "transform 0.15s", cursor: "default" }}
//       onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.5)"; e.currentTarget.style.zIndex = 2; e.currentTarget.style.position = "relative"; }}
//       onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.zIndex = ""; e.currentTarget.style.position = ""; }}
//     />
//   );
// }

// const DIFF_COLOR = { Easy: "#22c55e", Medium: "#eab308", Hard: "#ef4444" };
// const DIFF_BG    = { Easy: "rgba(34,197,94,0.1)", Medium: "rgba(234,179,8,0.1)", Hard: "rgba(239,68,68,0.1)" };

// // ── main ──────────────────────────────────────────────────────────────────────
// export default function Profile({ darkMode, setDarkMode }) {
//   const [data, setData]   = useState(null);
//   const [error, setError] = useState(null);

//   const t = th(darkMode);

//   useEffect(() => {
//     fetch("http://localhost:5000/api/problems/me", {
//       headers: { Authorization: localStorage.getItem("token") }
//     })
//       .then(r => r.json())
//       .then(d => { if (d.error) throw new Error(d.error); setData(d); })
//       .catch(err => setError(err.message));
//   }, []);

//   const totalSolved  = data?.totalSolved ?? 0;
//   const streak       = data?.currentStreak ?? 0;
//   const totalActive  = data?.totalActiveDays ?? 0;
//   const diff         = data?.difficultyBreakdown ?? { Easy: 0, Medium: 0, Hard: 0 };
//   const overallPct   = Math.min(Math.round((totalSolved / 45) * 100), 100);
//   const heatmap      = data?.heatmap ?? Array(364).fill({ date: "", count: 0 });
//   const recentSolved = data?.recentSolved ?? [];

//   const animSolved = useCountUp(totalSolved, 1200, 300);
//   const animStreak = useCountUp(streak, 900, 300);
//   const animActive = useCountUp(totalActive, 1000, 300);

//   const initials = data?.name
//     ? data.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase()
//     : "??";

//   if (error) return (
//     <div style={{ background: t.page, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
//       <div style={{ fontFamily: "'Space Mono',monospace", color: "#ef4444", fontSize: 13 }}>ERROR: {error}</div>
//     </div>
//   );

//   if (!data) return (
//     <>
//       <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
//       <div style={{ background: t.page, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.3s" }}>
//         <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}`}</style>
//         <div style={{ fontFamily: "'Space Mono',monospace", color: "#22c55e", fontSize: 13, letterSpacing: 2 }}>
//           <span style={{ animation: "blink 1s infinite" }}>▋</span> LOADING PROFILE...
//         </div>
//       </div>
//     </>
//   );

//   // shared card style
//   const card = { background: t.card, border: `1px solid ${t.border}`, borderRadius: 14, padding: 18, transition: "background 0.3s, border-color 0.3s" };
//   const cardTitle = { fontSize: 11, color: t.faint, fontFamily: "'Space Mono',monospace", textTransform: "uppercase", letterSpacing: 1, marginBottom: 14 };
//   const pill = { background: t.pill, border: `1px solid ${t.border}`, borderRadius: 20, padding: "4px 12px", fontSize: 11, color: t.faint, fontFamily: "'Space Mono',monospace" };

//   return (
//     <>
//       <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
//       <style>{fonts + keyframes}</style>

//       <div style={{ background: t.page, minHeight: "100vh", padding: "30px 28px", color: t.text, fontFamily: "'Syne',sans-serif", position: "relative", overflow: "hidden", transition: "background 0.3s, color 0.3s" }}>

//         {/* decorative bg */}
//         <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(rgba(34,197,94,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(34,197,94,0.04) 1px,transparent 1px)`, backgroundSize: "32px 32px", pointerEvents: "none" }} />
//         <div style={{ position: "absolute", top: -80, right: -80, width: 320, height: 320, background: "radial-gradient(circle,rgba(34,197,94,0.08) 0%,transparent 70%)", pointerEvents: "none" }} />

//         <div style={{ position: "relative", zIndex: 1 }}>

//           {/* HEADER */}
//           <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 28, animation: "fadeUp 0.5s ease both" }}>
//             <div style={{ position: "relative", width: 72, height: 72, flexShrink: 0 }}>
//               <svg viewBox="0 0 72 72" width="72" height="72" style={{ position: "absolute", inset: 0, animation: "spin 6s linear infinite" }}>
//                 <circle cx="36" cy="36" r="32" fill="none" stroke={t.border} strokeWidth="2" />
//                 <circle cx="36" cy="36" r="32" fill="none" stroke="#22c55e" strokeWidth="2" strokeDasharray="8 6" strokeLinecap="round" />
//               </svg>
//               <div style={{ position: "absolute", inset: 8, background: t.avatar, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 800, color: "#22c55e", fontFamily: "'Space Mono',monospace", letterSpacing: -1, transition: "background 0.3s" }}>
//                 {initials}
//               </div>
//             </div>
//             <div>
//               <p style={{ fontSize: 22, fontWeight: 800, color: t.text, margin: "0 0 3px", transition: "color 0.3s" }}>{data.name}</p>
//               <p style={{ fontSize: 13, color: t.muted, fontFamily: "'Space Mono',monospace", margin: "0 0 6px" }}>{data.email}</p>
//               <span style={{ display: "inline-flex", alignItems: "center", gap: 5, background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.25)", borderRadius: 20, padding: "3px 10px", fontSize: 11, color: "#22c55e", fontFamily: "'Space Mono',monospace", fontWeight: 700 }}>
//                 <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", animation: "pulse 2s infinite", display: "inline-block" }} /> Active Coder
//               </span>
//             </div>
//           </div>

//           {/* STAT CARDS */}
//           <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 20 }}>
//             <StatCard label="Problems Solved" value={`${animSolved}/45`} sub="total accepted"  color="#22c55e" dark={darkMode} />
//             <StatCard label="Current Streak"  value={`${animStreak}d`}  sub="days in a row"    color="#3b82f6" dark={darkMode} />
//             <StatCard label="Active Days"     value={animActive}         sub="last 12 months"   color="#a855f7" dark={darkMode} />
//           </div>

//           {/* PROGRESS + GOALS */}
//           <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>

//             <div style={card}>
//               <div style={cardTitle}>Completion by Difficulty</div>
//               <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
//                 <ProgressRing pct={overallPct} color="#22c55e" label={`${overallPct}%`} sublabel="overall" />
//                 <div style={{ flex: 1 }}>
//                   <DiffBar name="Easy"   count={diff.Easy}   max={Math.max(diff.Easy, 1)}   color="#22c55e" dark={darkMode} />
//                   <DiffBar name="Medium" count={diff.Medium} max={Math.max(diff.Medium, 1)} color="#eab308" dark={darkMode} />
//                   <DiffBar name="Hard"   count={diff.Hard}   max={Math.max(diff.Hard, 1)}   color="#ef4444" dark={darkMode} />
//                 </div>
//               </div>
//               <div style={{ marginTop: 14, paddingTop: 12, borderTop: `1px solid ${t.border}`, fontSize: 11, color: t.faint, fontFamily: "'Space Mono',monospace" }}>
//                 Total submissions: <span style={{ color: t.muted }}>{data.totalSubmissions}</span>
//               </div>
//             </div>

//             <div style={card}>
//               <div style={cardTitle}>Progress toward goals</div>
//               <SkillBar name="Total solved / 45"  pct={overallPct}                                                      color="#22c55e" dark={darkMode} />
//               <SkillBar name="Easy solved / 23"   pct={Math.min(Math.round((diff.Easy   / 23) * 100), 100)}             color="#22c55e" dark={darkMode} />
//               <SkillBar name="Medium solved / 15" pct={Math.min(Math.round((diff.Medium / 15) * 100), 100)}             color="#eab308" dark={darkMode} />
//               <SkillBar name="Hard solved / 7"    pct={Math.min(Math.round((diff.Hard   /  7) * 100), 100)}             color="#ef4444" dark={darkMode} />
//               <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" }}>
//                 <div style={pill}>Current: <span style={{ color: "#22c55e", fontWeight: 700 }}>{data.currentStreak}d</span></div>
//                 <div style={pill}>Longest: <span style={{ color: "#22c55e", fontWeight: 700 }}>{data.longestStreak}d</span></div>
//               </div>
//             </div>
//           </div>

//           {/* HEATMAP */}
//           <div style={{ ...card, marginBottom: 16 }}>
//             <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
//               <div style={cardTitle}>Submission Activity — Last 12 Months</div>
//               <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
//                 <span style={{ fontSize: 10, color: t.faint, fontFamily: "'Space Mono',monospace" }}>less</span>
//                 {[0,1,2,3,4].map(l => (
//                   <div key={l} style={{ width: 10, height: 10, borderRadius: 2, background: ["#0f1b12","#14532d","#166534","#15803d","#22c55e"][l] }} />
//                 ))}
//                 <span style={{ fontSize: 10, color: t.faint, fontFamily: "'Space Mono',monospace" }}>more</span>
//               </div>
//             </div>
//             <div style={{ display: "grid", gridTemplateColumns: "repeat(52, 1fr)", gap: 2 }}>
//               {heatmap.map((cell, i) => (
//                 <HeatmapCell key={i} count={typeof cell === "object" ? cell.count : 0} />
//               ))}
//             </div>
//             <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
//               <div style={pill}>Current streak: <span style={{ color: "#22c55e", fontWeight: 700 }}>{data.currentStreak} days</span></div>
//               <div style={pill}>Longest: <span style={{ color: "#22c55e", fontWeight: 700 }}>{data.longestStreak} days</span></div>
//               <div style={pill}>Active days: <span style={{ color: "#22c55e", fontWeight: 700 }}>{data.totalActiveDays}</span></div>
//             </div>
//           </div>

//           {/* RECENT SOLVED */}
//           <div style={card}>
//             <div style={cardTitle}>Recently Solved</div>
//             {recentSolved.length === 0 && (
//               <div style={{ fontSize: 13, color: t.faint, fontFamily: "'Space Mono',monospace" }}>No accepted submissions yet.</div>
//             )}
//             {recentSolved.map((r, i) => (
//               <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: i < recentSolved.length - 1 ? `1px solid ${t.border}` : "none" }}>
//                 <div style={{ width: 28, height: 28, borderRadius: 6, background: DIFF_BG[r.difficulty] ?? "rgba(100,116,139,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, flexShrink: 0 }}>✓</div>
//                 <span style={{ fontSize: 13, color: t.text, fontWeight: 600, flex: 1 }}>{r.title}</span>
//                 <span style={{ fontSize: 10, fontFamily: "'Space Mono',monospace", padding: "2px 8px", borderRadius: 10, fontWeight: 700, background: DIFF_BG[r.difficulty] ?? "rgba(100,116,139,0.1)", color: DIFF_COLOR[r.difficulty] ?? t.muted }}>{r.difficulty}</span>
//                 <span style={{ fontSize: 10, color: "#22c55e", fontFamily: "'Space Mono',monospace" }}>{r.status}</span>
//               </div>
//             ))}
//           </div>

//         </div>
//       </div>
//     </>
//   );
// }

// const fonts = `@import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;600;800&display=swap');`;

// const keyframes = `
//   @keyframes fadeUp { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
//   @keyframes spin   { to{transform:rotate(360deg)} }
//   @keyframes pulse  { 0%,100%{opacity:1} 50%{opacity:0.4} }
//   @keyframes blink  { 0%,100%{opacity:1} 50%{opacity:0} }
// `;

// // import { useEffect, useState } from "react";
// // import Navbar from "../components/Navbar";

// // export default function Profile({ darkMode, setDarkMode }) {
// //   const [user, setUser] = useState(null);

// //   useEffect(() => {
// //     fetch("http://localhost:5000/api/problems/me", {
// //       headers: {
// //         Authorization: localStorage.getItem("token")
// //       }
// //     })
// //       .then(res => res.json())
// //       .then(data => setUser(data))
// //       .catch(err => console.log(err));
// //   }, []);

// //   if (!user) return <div style={{ color: "white" }}>Loading...</div>;

// //   return (
// //     <>
// //       <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

// //       <div style={styles.page}>

// //         {/* PROFILE HEADER */}
// //         <div style={styles.header}>
// //           <h1>👤 Profile</h1>
// //           <p>Your coding progress</p>
// //         </div>

// //         {/* MAIN GRID */}
// //         <div style={styles.grid}>

// //           {/* USER CARD */}
// //           <div style={styles.card}>
// //             <h3>Account Info</h3>
// //             <p><b>Name:</b> {user.name}</p>
// //             <p><b>Email:</b> {user.email}</p>
// //           </div>

// //           {/* STATS CARD */}
// //           <div style={styles.card}>
// //             <h3>Stats</h3>
// //             <p style={styles.stat}>Solved: {user.solvedProblems.length}</p>
// //             <p>Total Submissions: {user.solvedProblems.length}</p>
// //           </div>

// //         </div>

// //       </div>
// //     </>
// //   );
// // }

// // const styles = {
// //   page: {
// //     background: "#020617",
// //     minHeight: "100vh",
// //     padding: "30px",
// //     color: "white",
// //     fontFamily: "Inter, sans-serif"
// //   },

// //   header: {
// //     marginBottom: "20px"
// //   },

// //   grid: {
// //     display: "flex",
// //     gap: "20px"
// //   },

// //   card: {
// //     background: "#0f172a",
// //     padding: "20px",
// //     borderRadius: "10px",
// //     flex: 1,
// //     border: "1px solid #1e293b"
// //   },

// //   stat: {
// //     color: "#22c55e",
// //     fontWeight: "600"
// //   }
// // };