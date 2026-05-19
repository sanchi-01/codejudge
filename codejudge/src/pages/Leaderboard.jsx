import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

// ── helpers ───────────────────────────────────────────────────────────────────
function useCountUp(target, duration = 1000, delay = 200) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!target && target !== 0) return;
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

function initials(name) {
  return (name || "?").split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
}

function getTier(solved) {
  if (solved >= 35) return ["Legendary", "#eab308"];
  if (solved >= 20) return ["Expert",    "#22c55e"];
  if (solved >= 10) return ["Rising",    "#3b82f6"];
  return              ["Beginner",   "#475569"];
}

const AVATAR_COLORS = [
  "#eab308", "#94a3b8", "#cd7c3a",
  "#22c55e", "#3b82f6", "#a855f7", "#f43f5e", "#06b6d4",
];
const RANK_COLORS = { 0: "#eab308", 1: "#94a3b8", 2: "#cd7c3a" };

// ── theme ─────────────────────────────────────────────────────────────────────
function th(dark) {
  return {
    page:      dark ? "#020617" : "#f1f5f9",
    card:      dark ? "#0f172a" : "#ffffff",
    border:    dark ? "#1e293b" : "#e2e8f0",
    text:      dark ? "#e2e8f0" : "#111827",
    muted:     dark ? "#94a3b8" : "#6b7280",
    faint:     dark ? "#475569" : "#9ca3af",
    dim:       dark ? "#334155" : "#cbd5e1",
    input:     dark ? "#020617" : "#f9fafb",
    rowHover:  dark ? "#1a2744" : "#eff6ff",
    barTrack:  dark ? "#1e293b" : "#e2e8f0",
  };
}

// ── AnimBar ───────────────────────────────────────────────────────────────────
function AnimBar({ pct, color, delay = 0, dark }) {
  const [w, setW] = useState(0);
  const t = th(dark);
  useEffect(() => {
    const id = setTimeout(() => setW(pct), 300 + delay);
    return () => clearTimeout(id);
  }, [pct]);
  return (
    <div style={{ width: 90 }}>
      <div style={{ height: 4, background: t.barTrack, borderRadius: 2, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${w}%`, background: color, borderRadius: 2, transition: "width 1s cubic-bezier(0.4,0,0.2,1)" }} />
      </div>
    </div>
  );
}

// ── Podium ────────────────────────────────────────────────────────────────────
function Podium({ users, dark }) {
  if (users.length < 1) return null;
  const t = th(dark);
  const order     = [users[1], users[0], users[2]].filter(Boolean);
  const heights   = [56, 80, 44];
  const sizes     = [52, 64, 44];
  const fontSizes = [16, 20, 14];
  const bgColors  = ["#94a3b8", "#eab308", "#cd7c3a"];
  const positions = [1, 0, 2];

  return (
    <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 12, marginBottom: 28, animation: "fadeUp 0.5s 0.2s ease both" }}>
      {order.map((u, i) => {
        const pos    = positions[i];
        const col    = bgColors[i];
        const solved = u.solvedProblems?.length ?? 0;
        return (
          <div key={u._id} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ position: "relative", width: sizes[i], height: sizes[i], borderRadius: "50%", background: col, display: "flex", alignItems: "center", justifyContent: "center", fontSize: fontSizes[i], fontWeight: 800, fontFamily: "'Space Mono',monospace", color: "#020617", marginBottom: 8 }}>
              {pos === 0 && <span style={{ position: "absolute", top: -18, left: "50%", transform: "translateX(-50%)", fontSize: 18, animation: "float 2.5s ease-in-out infinite" }}>👑</span>}
              {initials(u.name)}
            </div>
            <div style={{ fontSize: 12, color: t.muted, fontWeight: 600, marginBottom: 2, maxWidth: 80, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{u.name}</div>
            <div style={{ fontSize: 11, color: t.faint, fontFamily: "'Space Mono',monospace", marginBottom: 6 }}>{solved} solved</div>
            <div style={{ width: 80, height: heights[i], background: col, borderRadius: "8px 8px 0 0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 800, fontFamily: "'Space Mono',monospace", color: "#020617" }}>
              {pos + 1}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── Row ───────────────────────────────────────────────────────────────────────
function LeaderRow({ u, rank, max, delay, dark }) {
  const t         = th(dark);
  const color     = AVATAR_COLORS[rank % AVATAR_COLORS.length];
  const solved    = u.solvedProblems?.length ?? 0;
  const pct       = max > 0 ? Math.round((solved / max) * 100) : 0;
  const [tier, tc] = getTier(solved);
  const rankColor  = RANK_COLORS[rank] ?? t.faint;

  return (
    <div
      style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 16px", borderBottom: `1px solid ${t.border}`, background: t.card, transition: "background 0.15s", animation: `slideIn 0.4s ${delay}s ease both`, cursor: "default" }}
      onMouseEnter={e => e.currentTarget.style.background = t.rowHover}
      onMouseLeave={e => e.currentTarget.style.background = t.card}
    >
      <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 12, color: rankColor, minWidth: 28, textAlign: "center", fontWeight: 700 }}>
        {String(rank + 1).padStart(2, "0")}
      </div>
      <div style={{ width: 34, height: 34, borderRadius: "50%", background: `${color}20`, border: `1px solid ${color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, fontFamily: "'Space Mono',monospace", color, flexShrink: 0 }}>
        {initials(u.name)}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: t.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{u.name}</div>
        <div style={{ fontSize: 10, color: t.dim, fontFamily: "'Space Mono',monospace" }}>{u.email}</div>
      </div>
      <AnimBar pct={pct} color={color} delay={delay * 1000} dark={dark} />
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 9, fontFamily: "'Space Mono',monospace", padding: "2px 7px", borderRadius: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", background: `${tc}18`, color: tc }}>
          {tier}
        </span>
        <div style={{ fontSize: 14, fontWeight: 800, fontFamily: "'Space Mono',monospace", color, minWidth: 28, textAlign: "right" }}>
          {solved}
        </div>
      </div>
    </div>
  );
}

// ── main ──────────────────────────────────────────────────────────────────────
export default function Leaderboard({ darkMode, setDarkMode }) {
  const [users, setUsers]       = useState([]);
  const [query, setQuery]       = useState("");
  const [sortMode, setSortMode] = useState("solved");
  const [loading, setLoading]   = useState(true);

  const t = th(darkMode);

  useEffect(() => {
    fetch("http://localhost:5000/api/problems/leaderboard")
      .then(r => r.json())
      .then(d => { setUsers(d); setLoading(false); })
      .catch(err => { console.log(err); setLoading(false); });
  }, []);

  const sorted = [...users].sort((a, b) => {
    if (sortMode === "name") return a.name.localeCompare(b.name);
    return (b.solvedProblems?.length ?? 0) - (a.solvedProblems?.length ?? 0);
  });

  const filtered = sorted.filter(u =>
    u.name.toLowerCase().includes(query.toLowerCase()) ||
    u.email.toLowerCase().includes(query.toLowerCase())
  );

  const totalUsers = users.length;
  const topScore   = sorted[0]?.solvedProblems?.length ?? 0;
  const avgSolved  = totalUsers
    ? Math.round(users.reduce((s, u) => s + (u.solvedProblems?.length ?? 0), 0) / totalUsers)
    : 0;

  const animUsers = useCountUp(totalUsers, 800,  200);
  const animTop   = useCountUp(topScore,   1000, 200);
  const animAvg   = useCountUp(avgSolved,  900,  200);
  const maxSolved = filtered[0]?.solvedProblems?.length ?? 1;

  if (loading) return (
    <>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <div style={{ background: t.page, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.3s" }}>
        <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}`}</style>
        <div style={{ fontFamily: "'Space Mono',monospace", color: "#eab308", fontSize: 13, letterSpacing: 2 }}>
          <span style={{ animation: "blink 1s infinite" }}>▋</span> LOADING RANKINGS...
        </div>
      </div>
    </>
  );

  return (
    <>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <style>{fonts + keyframes}</style>

      <div style={{ background: t.page, minHeight: "100vh", padding: "30px 28px", color: t.text, fontFamily: "'Syne',sans-serif", position: "relative", overflow: "hidden", transition: "background 0.3s, color 0.3s" }}>

        {/* decorative bg */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(rgba(234,179,8,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(234,179,8,0.04) 1px,transparent 1px)`, backgroundSize: "32px 32px", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: -100, left: "50%", transform: "translateX(-50%)", width: 400, height: 200, background: "radial-gradient(ellipse,rgba(234,179,8,0.07) 0%,transparent 70%)", pointerEvents: "none" }} />

        <div style={{ position: "relative", zIndex: 1 }}>

          {/* HEADER */}
          <div style={{ textAlign: "center", marginBottom: 24, animation: "fadeUp 0.5s ease both" }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: t.text, letterSpacing: -1, margin: "0 0 4px", transition: "color 0.3s" }}>Leaderboard</div>
            <div style={{ fontSize: 12, color: t.faint, fontFamily: "'Space Mono',monospace", letterSpacing: 1 }}>LIVE RANKINGS · CODEJUDGE</div>
          </div>

          {/* STATS */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 24, animation: "fadeUp 0.5s 0.1s ease both" }}>
            {[
              { val: animUsers, color: "#eab308", lbl: "Total Users" },
              { val: animTop,   color: "#22c55e", lbl: "Top Score"   },
              { val: animAvg,   color: "#3b82f6", lbl: "Avg Solved"  },
            ].map(({ val, color, lbl }) => (
              <div key={lbl} style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 12, padding: "14px 16px", textAlign: "center", transition: "background 0.3s, border-color 0.3s" }}>
                <div style={{ fontSize: 26, fontWeight: 800, fontFamily: "'Space Mono',monospace", lineHeight: 1, color }}>{val}</div>
                <div style={{ fontSize: 10, color: t.faint, fontFamily: "'Space Mono',monospace", textTransform: "uppercase", letterSpacing: 1, marginTop: 4 }}>{lbl}</div>
              </div>
            ))}
          </div>

          {/* PODIUM */}
          {sorted.length >= 2 && <Podium users={sorted} dark={darkMode} />}

          {/* TABLE */}
          <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 14, overflow: "hidden", animation: "fadeUp 0.5s 0.3s ease both", transition: "background 0.3s, border-color 0.3s" }}>

            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 16px", borderBottom: `1px solid ${t.border}` }}>
              <input
                style={{ flex: 1, background: t.input, border: `1px solid ${t.border}`, borderRadius: 8, padding: "7px 12px", color: t.text, fontFamily: "'Space Mono',monospace", fontSize: 12, outline: "none", transition: "background 0.3s, color 0.3s, border-color 0.3s" }}
                placeholder="Search coders..."
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
              {["solved", "name"].map(mode => (
                <button
                  key={mode}
                  onClick={() => setSortMode(mode)}
                  style={{ background: t.input, border: `1px solid ${sortMode === mode ? "#eab308" : t.border}`, borderRadius: 8, padding: "7px 12px", color: sortMode === mode ? "#eab308" : t.faint, fontFamily: "'Space Mono',monospace", fontSize: 11, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.5px", transition: "border-color 0.2s, color 0.2s" }}>
                  {mode === "solved" ? "Solved" : "Name"}
                </button>
              ))}
            </div>

            {filtered.length === 0 && (
              <div style={{ padding: 24, textAlign: "center", color: t.faint, fontFamily: "'Space Mono',monospace", fontSize: 12 }}>
                No coders found.
              </div>
            )}
            {filtered.map((u, i) => (
              <LeaderRow key={u._id} u={u} rank={i} max={maxSolved} delay={i * 0.05} dark={darkMode} />
            ))}
          </div>

        </div>
      </div>
    </>
  );
}

const fonts = `@import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;600;800&display=swap');`;

const keyframes = `
  @keyframes fadeUp  { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
  @keyframes slideIn { from{opacity:0;transform:translateX(-8px)} to{opacity:1;transform:translateX(0)} }
  @keyframes float   { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(-4px)} }
  @keyframes blink   { 0%,100%{opacity:1} 50%{opacity:0} }
`;


// import { useEffect, useState, useRef } from "react";
// import Navbar from "../components/Navbar";

// // ── helpers ───────────────────────────────────────────────────────────────────
// function useCountUp(target, duration = 1000, delay = 200) {
//   const [val, setVal] = useState(0);
//   useEffect(() => {
//     if (!target && target !== 0) return;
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

// function initials(name) {
//   return (name || "?").split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
// }

// function getTier(solved) {
//   if (solved >= 35) return ["Legendary", "#eab308"];
//   if (solved >= 20) return ["Expert",    "#22c55e"];
//   if (solved >= 10) return ["Rising",    "#3b82f6"];
//   return              ["Beginner",   "#475569"];
// }

// const AVATAR_COLORS = [
//   "#eab308", "#94a3b8", "#cd7c3a",
//   "#22c55e", "#3b82f6", "#a855f7", "#f43f5e", "#06b6d4",
// ];
// const RANK_COLORS = { 0: "#eab308", 1: "#94a3b8", 2: "#cd7c3a" };

// // ── AnimBar — bar that animates on mount ─────────────────────────────────────
// function AnimBar({ pct, color, delay = 0 }) {
//   const [w, setW] = useState(0);
//   useEffect(() => {
//     const t = setTimeout(() => setW(pct), 300 + delay);
//     return () => clearTimeout(t);
//   }, [pct]);
//   return (
//     <div style={{ width: 90 }}>
//       <div style={{ height: 4, background: "#1e293b", borderRadius: 2, overflow: "hidden" }}>
//         <div style={{ height: "100%", width: `${w}%`, background: color, borderRadius: 2, transition: "width 1s cubic-bezier(0.4,0,0.2,1)" }} />
//       </div>
//     </div>
//   );
// }

// // ── Podium top-3 ──────────────────────────────────────────────────────────────
// function Podium({ users }) {
//   if (users.length < 1) return null;
//   const order = [users[1], users[0], users[2]].filter(Boolean);
//   const heights  = [56, 80, 44];
//   const sizes    = [52, 64, 44];
//   const fontSizes= [16, 20, 14];
//   const bgColors = ["#94a3b8", "#eab308", "#cd7c3a"];
//   const positions= [1, 0, 2]; // silver, gold, bronze index

//   return (
//     <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 12, marginBottom: 28, animation: "fadeUp 0.5s 0.2s ease both" }}>
//       {order.map((u, i) => {
//         const pos = positions[i];
//         const col = bgColors[i];
//         const solved = u.solvedProblems?.length ?? 0;
//         return (
//           <div key={u._id} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
//             <div style={{ position: "relative", width: sizes[i], height: sizes[i], borderRadius: "50%", background: col, display: "flex", alignItems: "center", justifyContent: "center", fontSize: fontSizes[i], fontWeight: 800, fontFamily: "'Space Mono', monospace", color: "#020617", marginBottom: 8 }}>
//               {pos === 0 && (
//                 <span style={{ position: "absolute", top: -18, left: "50%", transform: "translateX(-50%)", fontSize: 18, animation: "float 2.5s ease-in-out infinite" }}>👑</span>
//               )}
//               {initials(u.name)}
//             </div>
//             <div style={{ fontSize: 12, color: "#cbd5e1", fontWeight: 600, marginBottom: 2, maxWidth: 80, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{u.name}</div>
//             <div style={{ fontSize: 11, color: "#64748b", fontFamily: "'Space Mono', monospace", marginBottom: 6 }}>{solved} solved</div>
//             <div style={{ width: 80, height: heights[i], background: col, borderRadius: "8px 8px 0 0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 800, fontFamily: "'Space Mono', monospace", color: "#020617" }}>
//               {pos + 1}
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// // ── Row ───────────────────────────────────────────────────────────────────────
// function LeaderRow({ u, rank, max, delay }) {
//   const color   = AVATAR_COLORS[rank % AVATAR_COLORS.length];
//   const solved  = u.solvedProblems?.length ?? 0;
//   const pct     = max > 0 ? Math.round((solved / max) * 100) : 0;
//   const [tier, tc] = getTier(solved);
//   const rankColor  = RANK_COLORS[rank] ?? "#475569";

//   return (
//     <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 16px", borderBottom: "1px solid #1e293b", background: "#0f172a", transition: "background 0.15s", animation: `slideIn 0.4s ${delay}s ease both`, cursor: "default" }}
//       onMouseEnter={e => e.currentTarget.style.background = "#1a2744"}
//       onMouseLeave={e => e.currentTarget.style.background = "#0f172a"}>

//       {/* rank */}
//       <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: rankColor, minWidth: 28, textAlign: "center", fontWeight: 700 }}>
//         {String(rank + 1).padStart(2, "0")}
//       </div>

//       {/* avatar */}
//       <div style={{ width: 34, height: 34, borderRadius: "50%", background: `${color}20`, border: `1px solid ${color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, fontFamily: "'Space Mono', monospace", color, flexShrink: 0 }}>
//         {initials(u.name)}
//       </div>

//       {/* name + email */}
//       <div style={{ flex: 1, minWidth: 0 }}>
//         <div style={{ fontSize: 13, fontWeight: 600, color: "#cbd5e1", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{u.name}</div>
//         <div style={{ fontSize: 10, color: "#334155", fontFamily: "'Space Mono', monospace" }}>{u.email}</div>
//       </div>

//       {/* progress bar */}
//       <AnimBar pct={pct} color={color} delay={delay * 1000} />

//       {/* tier badge + count */}
//       <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
//         <span style={{ fontSize: 9, fontFamily: "'Space Mono', monospace", padding: "2px 7px", borderRadius: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", background: `${tc}18`, color: tc }}>
//           {tier}
//         </span>
//         <div style={{ fontSize: 14, fontWeight: 800, fontFamily: "'Space Mono', monospace", color, minWidth: 28, textAlign: "right" }}>
//           {solved}
//         </div>
//       </div>
//     </div>
//   );
// }

// // ── main ──────────────────────────────────────────────────────────────────────
// export default function Leaderboard({ darkMode, setDarkMode }) {
//   const [users, setUsers]       = useState([]);
//   const [query, setQuery]       = useState("");
//   const [sortMode, setSortMode] = useState("solved");
//   const [loading, setLoading]   = useState(true);

//   useEffect(() => {
//     fetch("http://localhost:5000/api/problems/leaderboard")
//       .then(r => r.json())
//       .then(d => { setUsers(d); setLoading(false); })
//       .catch(err => { console.log(err); setLoading(false); });
//   }, []);

//   // sort
//   const sorted = [...users].sort((a, b) => {
//     if (sortMode === "name") return a.name.localeCompare(b.name);
//     return (b.solvedProblems?.length ?? 0) - (a.solvedProblems?.length ?? 0);
//   });

//   // filter
//   const filtered = sorted.filter(u =>
//     u.name.toLowerCase().includes(query.toLowerCase()) ||
//     u.email.toLowerCase().includes(query.toLowerCase())
//   );

//   const totalUsers = users.length;
//   const topScore   = sorted[0]?.solvedProblems?.length ?? 0;
//   const avgSolved  = totalUsers
//     ? Math.round(users.reduce((s, u) => s + (u.solvedProblems?.length ?? 0), 0) / totalUsers)
//     : 0;

//   const animUsers = useCountUp(totalUsers, 800,  200);
//   const animTop   = useCountUp(topScore,   1000, 200);
//   const animAvg   = useCountUp(avgSolved,  900,  200);

//   const maxSolved = filtered[0]?.solvedProblems?.length ?? 1;

//   if (loading) return (
//     <>
//       <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
//       <div style={{ background: "#020617", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
//         <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}`}</style>
//         <div style={{ fontFamily: "'Space Mono',monospace", color: "#eab308", fontSize: 13, letterSpacing: 2 }}>
//           <span style={{ animation: "blink 1s infinite" }}>▋</span> LOADING RANKINGS...
//         </div>
//       </div>
//     </>
//   );

//   return (
//     <>
//       <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
//       <style>{fonts + keyframes}</style>
//       <div style={s.page}>
//         <div style={s.bgGrid} />
//         <div style={s.bgGlow} />
//         <div style={{ position: "relative", zIndex: 1 }}>

//           {/* HEADER */}
//           <div style={s.header}>
//             <div style={s.title}>Leaderboard</div>
//             <div style={s.sub}>LIVE RANKINGS · CODEJUDGE</div>
//           </div>

//           {/* STATS */}
//           <div style={s.statGrid}>
//             <div style={s.statCard}>
//               <div style={{ ...s.statVal, color: "#eab308" }}>{animUsers}</div>
//               <div style={s.statLbl}>Total Users</div>
//             </div>
//             <div style={s.statCard}>
//               <div style={{ ...s.statVal, color: "#22c55e" }}>{animTop}</div>
//               <div style={s.statLbl}>Top Score</div>
//             </div>
//             <div style={s.statCard}>
//               <div style={{ ...s.statVal, color: "#3b82f6" }}>{animAvg}</div>
//               <div style={s.statLbl}>Avg Solved</div>
//             </div>
//           </div>

//           {/* PODIUM */}
//           {sorted.length >= 2 && <Podium users={sorted} />}

//           {/* TABLE */}
//           <div style={s.tableCard}>
//             {/* search + sort */}
//             <div style={s.searchRow}>
//               <input
//                 style={s.search}
//                 placeholder="Search coders..."
//                 value={query}
//                 onChange={e => setQuery(e.target.value)}
//               />
//               {["solved", "name"].map(mode => (
//                 <button
//                   key={mode}
//                   onClick={() => setSortMode(mode)}
//                   style={{ ...s.filterBtn, ...(sortMode === mode ? s.filterBtnActive : {}) }}>
//                   {mode === "solved" ? "Solved" : "Name"}
//                 </button>
//               ))}
//             </div>

//             {/* rows */}
//             {filtered.length === 0 && (
//               <div style={{ padding: 24, textAlign: "center", color: "#334155", fontFamily: "'Space Mono',monospace", fontSize: 12 }}>
//                 No coders found.
//               </div>
//             )}
//             {filtered.map((u, i) => (
//               <LeaderRow key={u._id} u={u} rank={i} max={maxSolved} delay={i * 0.05} />
//             ))}
//           </div>

//         </div>
//       </div>
//     </>
//   );
// }

// // ── styles ────────────────────────────────────────────────────────────────────
// const fonts = `@import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;600;800&display=swap');`;

// const keyframes = `
//   @keyframes fadeUp  { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
//   @keyframes slideIn { from{opacity:0;transform:translateX(-8px)} to{opacity:1;transform:translateX(0)} }
//   @keyframes float   { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(-4px)} }
//   @keyframes blink   { 0%,100%{opacity:1} 50%{opacity:0} }
// `;

// const s = {
//   page:    { background:"#020617", minHeight:"100vh", padding:"30px 28px", color:"#e2e8f0", fontFamily:"'Syne',sans-serif", position:"relative", overflow:"hidden" },
//   bgGrid:  { position:"absolute", inset:0, backgroundImage:"linear-gradient(rgba(234,179,8,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(234,179,8,0.04) 1px,transparent 1px)", backgroundSize:"32px 32px", pointerEvents:"none" },
//   bgGlow:  { position:"absolute", top:-100, left:"50%", transform:"translateX(-50%)", width:400, height:200, background:"radial-gradient(ellipse,rgba(234,179,8,0.07) 0%,transparent 70%)", pointerEvents:"none" },

//   header:  { textAlign:"center", marginBottom:24, animation:"fadeUp 0.5s ease both" },
//   title:   { fontSize:28, fontWeight:800, color:"#f1f5f9", letterSpacing:-1, margin:"0 0 4px" },
//   sub:     { fontSize:12, color:"#475569", fontFamily:"'Space Mono',monospace", letterSpacing:1 },

//   statGrid:  { display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:24, animation:"fadeUp 0.5s 0.1s ease both" },
//   statCard:  { background:"#0f172a", border:"1px solid #1e293b", borderRadius:12, padding:"14px 16px", textAlign:"center" },
//   statVal:   { fontSize:26, fontWeight:800, fontFamily:"'Space Mono',monospace", lineHeight:1 },
//   statLbl:   { fontSize:10, color:"#475569", fontFamily:"'Space Mono',monospace", textTransform:"uppercase", letterSpacing:1, marginTop:4 },

//   tableCard:   { background:"#0f172a", border:"1px solid #1e293b", borderRadius:14, overflow:"hidden", animation:"fadeUp 0.5s 0.3s ease both" },
//   searchRow:   { display:"flex", alignItems:"center", gap:10, padding:"14px 16px", borderBottom:"1px solid #1e293b" },
//   search:      { flex:1, background:"#020617", border:"1px solid #1e293b", borderRadius:8, padding:"7px 12px", color:"#e2e8f0", fontFamily:"'Space Mono',monospace", fontSize:12, outline:"none" },
//   filterBtn:   { background:"#020617", border:"1px solid #1e293b", borderRadius:8, padding:"7px 12px", color:"#64748b", fontFamily:"'Space Mono',monospace", fontSize:11, cursor:"pointer", textTransform:"uppercase", letterSpacing:"0.5px", transition:"border-color 0.2s, color 0.2s" },
//   filterBtnActive: { borderColor:"#eab308", color:"#eab308" },
// };
// // import { useEffect, useState } from "react";
// // import Navbar from "../components/Navbar";

// // export default function Leaderboard({ darkMode, setDarkMode }) {
// //   const [users, setUsers] = useState([]);

// //   useEffect(() => {
// //     fetch("http://localhost:5000/api/problems/leaderboard")
// //       .then(res => res.json())
// //       .then(data => setUsers(data))
// //       .catch(err => console.log(err));
// //   }, []);

// //   return (
// //     <>
// //       <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

// //       <div style={styles.page}>
        
// //         {/* HEADER */}
// //         <div style={styles.header}>
// //           <h1>🏆 Leaderboard</h1>
// //           <p>Top coders based on solved problems</p>
// //         </div>

// //         {/* STATS */}
// //         <div style={styles.stats}>
// //           <div style={styles.statCard}>
// //             <h3>{users.length}</h3>
// //             <p>Total Users</p>
// //           </div>

// //           <div style={styles.statCard}>
// //             <h3>
// //               {users[0]?.solvedProblems?.length || 0}
// //             </h3>
// //             <p>Top Score</p>
// //           </div>
// //         </div>

// //         {/* TABLE */}
// //         <div style={styles.tableCard}>
// //           <table style={styles.table}>
// //             <thead>
// //               <tr>
// //                 <th>#</th>
// //                 <th>Name</th>
// //                 <th>Solved</th>
// //               </tr>
// //             </thead>

// //             <tbody>
// //               {users.map((u, i) => (
// //                 <tr key={u._id} style={styles.row}>
// //                   <td>
// //                     {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : i + 1}
// //                   </td>
// //                   <td>{u.name}</td>
// //                   <td style={{ color: "#22c55e", fontWeight: "600" }}>
// //                     {u.solvedProblems.length}
// //                   </td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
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

// //   stats: {
// //     display: "flex",
// //     gap: "20px",
// //     marginBottom: "20px"
// //   },

// //   statCard: {
// //     background: "#0f172a",
// //     padding: "20px",
// //     borderRadius: "10px",
// //     flex: 1,
// //     textAlign: "center",
// //     border: "1px solid #1e293b"
// //   },

// //   tableCard: {
// //     background: "#0f172a",
// //     borderRadius: "10px",
// //     padding: "20px",
// //     border: "1px solid #1e293b"
// //   },

// //   table: {
// //     width: "100%",
// //     borderCollapse: "collapse"
// //   },

// //   row: {
// //     borderBottom: "1px solid #1e293b",
// //     height: "50px"
// //   }
// // };