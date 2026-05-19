import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import problems from "../data/problems";

// export default function Home() {
   export default function Home({ darkMode, setDarkMode }) {
  const navigate = useNavigate();

  const easy = problems.filter(p => p.difficulty === "Easy").length;
  const medium = problems.filter(p => p.difficulty === "Medium").length;
  const hard = problems.filter(p => p.difficulty === "Hard").length;

  return (
    <>
     <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <div style={styles.page}>

        {/* HERO SECTION */}
        <div style={styles.hero}>

          {/* LEFT */}
          <div style={styles.left}>
            <div style={styles.tag}>
              🔵 Sharpen your problem-solving skills
            </div>

            <h1 style={styles.title}>
              Think Clearly,
              <br />
              <span style={styles.gradient}>Code Fearlessly</span>
            </h1>

            <p style={styles.subtitle}>
              Practice real interview questions. Write code, run tests,
              and improve your skills step by step.
            </p>

            <div style={styles.buttonRow}>
              <button
                style={styles.primaryBtn}
                onClick={() => navigate("/problems")}
              >
                Start Practicing →
              </button>

              <button
                style={styles.secondaryBtn}
                onClick={() => navigate("/roadmap")}
                >
                📖 View Roadmap
              </button>
            </div>

            {/* STATS */}
            <div style={styles.stats}>
              <StatBox number="20+" label="Problems" />
              <StatBox number={easy} label="Easy" />
              <StatBox number={medium} label="Medium" />
              <StatBox number={hard} label="Hard" />
            </div>
          </div>

          {/* RIGHT CODE CARD */}
          <div style={styles.codeCard}>
            <div style={styles.codeHeader}>
              <div style={{ display: "flex", gap: 6 }}>
                <span style={styles.dotRed} />
                <span style={styles.dotYellow} />
                <span style={styles.dotGreen} />
              </div>
              <span style={{ color: "#94a3b8", fontSize: 13 }}>
                solution.js — Two Sum
              </span>
            </div>

            <pre style={styles.code}>
{`// Hash map approach — O(n)
var twoSum = function(nums, target) {
  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    const comp = target - nums[i];

    if (map.has(comp)) {
      return [map.get(comp), i];
    }

    map.set(nums[i], i);
  }
};`}
            </pre>

            <div style={styles.result}>
              ✅ 3/3 test cases passed • 72ms runtime
            </div>
          </div>

        </div>

      </div>
      <Footer />
    </>
  );
}

function StatBox({ number, label }) {
  return (
    <div style={styles.statBox}>
      <div style={styles.statNumber}>{number}</div>
      <div style={styles.statLabel}>{label}</div>
    </div>
  );
}

const styles = {

  page: {
    minHeight: "100vh",
    background: "var(--bg)",
    color: "var(--text)",
    fontFamily: "Inter, sans-serif",
    padding: "40px",
  },

  hero: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "40px",
    marginTop: "60px",
    flexWrap: "wrap",
  },

  left: {
    flex: 1,
    minWidth: "300px",
  },

  tag: {
    background: "rgba(59,130,246,0.15)",
    padding: "6px 14px",
    borderRadius: "20px",
    display: "inline-block",
    marginBottom: "20px",
    fontSize: "13px",
    color: "#93c5fd",
  },

  title: {
    fontSize: "54px",
    fontWeight: "800",
    lineHeight: "1.1",
    marginBottom: "20px",
  },

  gradient: {
    background: "linear-gradient(90deg,#60a5fa,#a78bfa)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  subtitle: {
    color: "var(--muted)",
    fontSize: "16px",
    maxWidth: "500px",
    marginBottom: "30px",
  },

  buttonRow: {
    display: "flex",
    gap: "15px",
    marginBottom: "35px",
  },

 primaryBtn: {
  background: "linear-gradient(90deg,#6366f1,#8b5cf6)",
  border: "none",
  padding: "12px 22px",
  borderRadius: "8px",
  color: "white",
  fontWeight: "600",
  cursor: "pointer",
},

secondaryBtn:{
  background:"var(--card)",
  border:"1px solid var(--border)",
  padding:"12px 22px",
  borderRadius:"8px",
  color:"var(--text)",
  cursor:"pointer",
  fontWeight:"500"
},

  stats: {
    display: "flex",
    gap: "20px",
  },

  statBox: {
    background: "var(--card)",
    padding: "16px 24px",
    borderRadius: "12px",
    border: "1px solid var(--border)",
  },

  statNumber: {
    fontSize: "22px",
    fontWeight: "700",
  },

  statLabel: {
    fontSize: "13px",
    color: "var(--muted)",
  },

  codeCard: {
    flex: 1,
    background: "var(--card)",
    borderRadius: "16px",
    border: "1px solid var(--border)",
    padding: "20px",
    minWidth: "300px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
  },

  codeHeader: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "15px",
  },

  dotRed: { width: 10, height: 10, borderRadius: "50%", background: "#ef4444" },
  dotYellow: { width: 10, height: 10, borderRadius: "50%", background: "#facc15" },
  dotGreen: { width: 10, height: 10, borderRadius: "50%", background: "#22c55e" },

  code: {
    background: "var(--bg)",
    color: "var(--text)",
    fontSize: "13px",
    lineHeight: "1.6",
    marginBottom: "15px",
  },

  result: {
    background: "#022c22",
    padding: "10px",
    borderRadius: "8px",
    color: "#4ade80",
    fontSize: "13px",
  },
};
// const styles = {

//   page: {
//     minHeight: "100vh",
//     background: "radial-gradient(circle at 20% 20%, #0f172a, #020617)",
//     color: "white",
//     fontFamily: "Inter, sans-serif",
//     padding: "40px",
//   },

//   hero: {
//     maxWidth: "1200px",
//     margin: "0 auto",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "space-between",
//     gap: "40px",
//     marginTop: "60px",
//     flexWrap: "wrap",
//   },

//   left: {
//     flex: 1,
//     minWidth: "300px",
//   },

//   tag: {
//     background: "rgba(59,130,246,0.15)",
//     padding: "6px 14px",
//     borderRadius: "20px",
//     display: "inline-block",
//     marginBottom: "20px",
//     fontSize: "13px",
//     color: "#93c5fd",
//   },

//   title: {
//     fontSize: "54px",
//     fontWeight: "800",
//     lineHeight: "1.1",
//     marginBottom: "20px",
//   },

//   gradient: {
//     background: "linear-gradient(90deg,#60a5fa,#a78bfa)",
//     WebkitBackgroundClip: "text",
//     WebkitTextFillColor: "transparent",
//   },

//   subtitle: {
//     color: "#94a3b8",
//     fontSize: "16px",
//     maxWidth: "500px",
//     marginBottom: "30px",
//   },

//   buttonRow: {
//     display: "flex",
//     gap: "15px",
//     marginBottom: "35px",
//   },

//   primaryBtn: {
//     background: "linear-gradient(90deg,#6366f1,#8b5cf6)",
//     border: "none",
//     padding: "12px 22px",
//     borderRadius: "8px",
//     color: "white",
//     fontWeight: "600",
//     cursor: "pointer",
//   },

//   secondaryBtn: {
//     background: "transparent",
//     border: "1px solid #334155",
//     padding: "12px 22px",
//     borderRadius: "8px",
//     color: "#cbd5f5",
//     cursor: "pointer",
//   },

//   stats: {
//     display: "flex",
//     gap: "20px",
//   },

//   statBox: {
//     background: "#020617",
//     padding: "16px 24px",
//     borderRadius: "12px",
//     border: "1px solid #1e293b",
//   },

//   statNumber: {
//     fontSize: "22px",
//     fontWeight: "700",
//   },

//   statLabel: {
//     fontSize: "13px",
//     color: "#94a3b8",
//   },

//   codeCard: {
//     flex: 1,
//     background: "#020617",
//     borderRadius: "16px",
//     border: "1px solid #1e293b",
//     padding: "20px",
//     minWidth: "300px",
//     boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
//   },

//   codeHeader: {
//     display: "flex",
//     justifyContent: "space-between",
//     marginBottom: "15px",
//   },

//   dotRed: { width: 10, height: 10, borderRadius: "50%", background: "#ef4444" },
//   dotYellow: { width: 10, height: 10, borderRadius: "50%", background: "#facc15" },
//   dotGreen: { width: 10, height: 10, borderRadius: "50%", background: "#22c55e" },

//   code: {
//     background: "#020617",
//     color: "#e2e8f0",
//     fontSize: "13px",
//     lineHeight: "1.6",
//     marginBottom: "15px",
//   },

//   result: {
//     background: "#022c22",
//     padding: "10px",
//     borderRadius: "8px",
//     color: "#4ade80",
//     fontSize: "13px",
//   },
// };