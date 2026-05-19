import Editor from "@monaco-editor/react";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

export default function EditorPage({ darkMode, setDarkMode }) {

  const { id } = useParams();
  const navigate = useNavigate();

  const [problem, setProblem] = useState(null);
  const [allProblems, setAllProblems] = useState([]);
  const [code, setCode] = useState("");
  const [results, setResults] = useState([]);
  const [solvedIds, setSolvedIds] = useState([]);

  // fetch current problem
  useEffect(() => {
    fetch(`http://localhost:5000/api/problems/${id}`)
      .then(res => res.json())
      .then(data => {
        setProblem(data);
        setCode(`return input.split(" ").reduce((a,b)=>Number(a)+Number(b),0);`);
      });
  }, [id]);

  // fetch all problems
  useEffect(() => {
    fetch("http://localhost:5000/api/problems")
      .then(res => res.json())
      .then(data => setAllProblems(data));
  }, []);

  // fetch solved problems
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      fetch("http://localhost:5000/api/problems/me", {
        headers: { Authorization: token }
      })
        .then(r => r.json())
        .then(d => setSolvedIds(d.solvedProblems.map(p => p._id || p)))
        .catch(err => console.log(err));
    }
  }, []);

  if (!problem) return <div style={{ padding: "20px" }}>Loading...</div>;

  const isSolved = solvedIds.includes(id);

  // navigation logic
  const currentIndex = allProblems.findIndex(p => p._id === id);

  const goNext = () => {
    if (currentIndex < allProblems.length - 1) {
      navigate(`/editor/${allProblems[currentIndex + 1]._id}`);
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      navigate(`/editor/${allProblems[currentIndex - 1]._id}`);
    }
  };

  // run code
  const handleRun = () => {
    try {
      const fn = new Function("input", code);

      let temp = [];

      problem.testCases.forEach(tc => {
        const output = fn(tc.input);
        temp.push({
          input: tc.input,
          expected: tc.output,
          output: String(output),
          passed: String(output) === tc.output
        });
      });

      setResults(temp);

      const allPassed = temp.every(t => t.passed);

      if (allPassed) {
        fetch("http://localhost:5000/api/problems/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": localStorage.getItem("token")
          },
          body: JSON.stringify({ problemId: problem._id })
        }).then(() => {
          // mark as solved instantly in UI
          setSolvedIds(prev => [...new Set([...prev, id])]);
        });
      }

    } catch {
      alert("Error in code");
    }
  };

  return (
    <>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <div style={styles.container}>

        {/* LEFT PANEL */}
        <div style={styles.left}>

          {/* NAV */}
          <div style={styles.navBar}>
            <button onClick={goPrev} style={styles.navBtn}>◀ Prev</button>
            <button onClick={goNext} style={styles.navBtn}>Next ▶</button>
          </div>

          {/* TITLE with tick if solved */}
          <h2 style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            {problem.title}
            {isSolved && (
              <span style={{
                background: "#064e3b",
                color: "#22c55e",
                fontSize: "13px",
                fontWeight: "700",
                padding: "3px 10px",
                borderRadius: "20px",
                border: "1px solid #22c55e44"
              }}>
                ✔ Solved
              </span>
            )}
          </h2>

          <span style={{
            ...styles.badge,
            ...(problem.difficulty === "Medium"
              ? { background: "#78350f", color: "#fbbf24" }
              : problem.difficulty === "Hard"
              ? { background: "#7f1d1d", color: "#f87171" }
              : {})
          }}>
            {problem.difficulty}
          </span>

          <div style={styles.descBox}>

            <h3>Description</h3>
            <p>{problem.description}</p>

            <h3>Example</h3>
            <pre style={styles.example}>
Input: {problem.testCases[0]?.input}
Output: {problem.testCases[0]?.output}
            </pre>

            <h3>Constraints</h3>
            <ul>
              <li>1 ≤ n ≤ 10⁵</li>
              <li>Input is valid</li>
              <li>Return exact output</li>
            </ul>

          </div>

        </div>

        {/* RIGHT PANEL */}
        <div style={styles.right}>

          {/* TOP BAR */}
          <div style={styles.topBar}>
            <button style={styles.runBtn} onClick={handleRun}>
              Run Code ▶
            </button>
          </div>

          {/* EDITOR */}
          <Editor
            height="60%"
            language="javascript"
            value={code}
            onChange={(value) => setCode(value)}
            theme={darkMode ? "vs-dark" : "light"}
          />

          {/* RESULTS */}
          <div style={styles.output}>
            <h3>Test Results</h3>

            {results.length === 0 && <p>No results yet...</p>}

            {results.map((r, i) => (
              <div
                key={i}
                style={{
                  ...styles.resultCard,
                  borderLeft: r.passed ? "5px solid #22c55e" : "5px solid #ef4444",
                }}
              >
                <div style={styles.resultHeader}>
                  <span>Test Case {i + 1}</span>
                  <span style={{ color: r.passed ? "#22c55e" : "#ef4444" }}>
                    {r.passed ? "✔ Passed" : "✖ Failed"}
                  </span>
                </div>

                <div style={styles.resultRow}><b>Input:</b> {r.input}</div>
                <div style={styles.resultRow}><b>Expected:</b> {r.expected}</div>
                <div style={styles.resultRow}><b>Your Output:</b> {r.output}</div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </>
  );
}

const styles = {
  container: {
    display: "flex",
    height: "calc(100vh - 60px)",
    background: "var(--bg)",
    color: "var(--text)",
  },
  left: {
    flex: 1,
    padding: "25px",
    borderRight: "1px solid var(--border)",
    overflow: "auto",
  },
  right: {
    flex: 1.2,
    display: "flex",
    flexDirection: "column",
    background: "var(--bg)",
  },
  navBar: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px",
  },
  navBtn: {
    background: "var(--card)",
    color: "var(--text)",
    border: "1px solid var(--border)",
    padding: "6px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  topBar: {
    padding: "10px",
    borderBottom: "1px solid var(--border)",
  },
  runBtn: {
    background: "#2563eb",
    color: "white",
    padding: "8px 16px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  descBox: {
    marginTop: "20px",
  },
  example: {
    background: "var(--card)",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid var(--border)",
  },
  badge: {
    background: "#dcfce7",
    color: "#15803d",
    padding: "4px 10px",
    borderRadius: "6px",
    display: "inline-block",
    marginBottom: "10px",
  },
  output: {
    padding: "16px",
    overflow: "auto",
    height: "40%",
    borderTop: "1px solid var(--border)",
  },
  resultCard: {
    background: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: "10px",
    padding: "14px",
    marginBottom: "12px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
  resultHeader: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "8px",
    fontWeight: "600",
  },
  resultRow: {
    fontSize: "14px",
    marginBottom: "4px",
  }
};
// import Editor from "@monaco-editor/react";
// import { useParams, useNavigate } from "react-router-dom";
// import { useState, useEffect } from "react";
// import Navbar from "../components/Navbar";

// export default function EditorPage({ darkMode, setDarkMode }) {

//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [problem, setProblem] = useState(null);
//   const [allProblems, setAllProblems] = useState([]);
//   const [code, setCode] = useState("");
//   const [results, setResults] = useState([]);

//   // fetch current problem
//   useEffect(() => {
//     fetch(`http://localhost:5000/api/problems/${id}`)
//       .then(res => res.json())
//       .then(data => {
//         setProblem(data);
//         setCode(`return input.split(" ").reduce((a,b)=>Number(a)+Number(b),0);`);
//       });
//   }, [id]);

//   // fetch all problems
//   useEffect(() => {
//     fetch("http://localhost:5000/api/problems")
//       .then(res => res.json())
//       .then(data => setAllProblems(data));
//   }, []);

//   if (!problem) return <div style={{ padding: "20px" }}>Loading...</div>;

//   // navigation logic
//   const currentIndex = allProblems.findIndex(p => p._id === id);

//   const goNext = () => {
//     if (currentIndex < allProblems.length - 1) {
//       navigate(`/editor/${allProblems[currentIndex + 1]._id}`);
//     }
//   };

//   const goPrev = () => {
//     if (currentIndex > 0) {
//       navigate(`/editor/${allProblems[currentIndex - 1]._id}`);
//     }
//   };

//   // run code
//   const handleRun = () => {
//     try {
//       const fn = new Function("input", code);

//       let temp = [];

//       problem.testCases.forEach(tc => {
//         const output = fn(tc.input);

//         temp.push({
//           input: tc.input,
//           expected: tc.output,
//           output: String(output),
//           passed: String(output) === tc.output
//         });
//       });

     
// setResults(temp);
      
// const allPassed = temp.every(t => t.passed);

// if (allPassed) {
//   fetch("http://localhost:5000/api/problems/submit", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       "Authorization": localStorage.getItem("token")
//     },
//     body: JSON.stringify({
//       problemId: problem._id
//     })
//   });
// }

//     } catch {
//       alert("Error in code");
//     }
//   };

//   return (
//     <>
//       <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

//       <div style={styles.container}>

//         {/* LEFT PANEL */}
//         <div style={styles.left}>

//           {/* NAV */}
//           <div style={styles.navBar}>
//             <button onClick={goPrev} style={styles.navBtn}>◀ Prev</button>
//             <button onClick={goNext} style={styles.navBtn}>Next ▶</button>
//           </div>

//           <h2>{problem.title}</h2>

//           <span style={styles.badge}>{problem.difficulty}</span>

//           <div style={styles.descBox}>

//             <h3>Description</h3>
//             <p>{problem.description}</p>

//             <h3>Example</h3>
//             <pre style={styles.example}>
// Input: {problem.testCases[0]?.input}
// Output: {problem.testCases[0]?.output}
//             </pre>

//             <h3>Constraints</h3>
//             <ul>
//               <li>1 ≤ n ≤ 10⁵</li>
//               <li>Input is valid</li>
//               <li>Return exact output</li>
//             </ul>

//           </div>

//         </div>

//         {/* RIGHT PANEL */}
//         <div style={styles.right}>

//           {/* TOP BAR */}
//           <div style={styles.topBar}>
//             <button style={styles.runBtn} onClick={handleRun}>
//               Run Code ▶
//             </button>
//           </div>

//           {/* EDITOR */}
//           <Editor
//             height="60%"
//             language="javascript"
//             value={code}
//             onChange={(value) => setCode(value)}
//             theme={darkMode ? "vs-dark" : "light"}
//           />

//           {/* RESULTS */}
//           <div style={styles.output}>
//             <h3>Test Results</h3>

//             {results.length === 0 && <p>No results yet...</p>}

//             {results.map((r, i) => (
//               <div
//                 key={i}
//                 style={{
//                   ...styles.resultCard,
//                   borderLeft: r.passed
//                     ? "5px solid #22c55e"
//                     : "5px solid #ef4444",
//                 }}
//               >
//                 <div style={styles.resultHeader}>
//                   <span>Test Case {i + 1}</span>
//                   <span style={{ color: r.passed ? "#22c55e" : "#ef4444" }}>
//                     {r.passed ? "✔ Passed" : "✖ Failed"}
//                   </span>
//                 </div>

//                 <div style={styles.resultRow}>
//                   <b>Input:</b> {r.input}
//                 </div>

//                 <div style={styles.resultRow}>
//                   <b>Expected:</b> {r.expected}
//                 </div>

//                 <div style={styles.resultRow}>
//                   <b>Your Output:</b> {r.output}
//                 </div>
//               </div>
//             ))}
//           </div>

//         </div>

//       </div>
//     </>
//   );
// }

// const styles = {

//   container: {
//     display: "flex",
//     height: "calc(100vh - 60px)",
//     background: "var(--bg)",
//     color: "var(--text)",
//   },

//   left: {
//     flex: 1,
//     padding: "25px",
//     borderRight: "1px solid var(--border)",
//     overflow: "auto",
//   },

//   right: {
//     flex: 1.2,
//     display: "flex",
//     flexDirection: "column",
//     background: "var(--bg)",
//   },

//   navBar: {
//     display: "flex",
//     justifyContent: "space-between",
//     marginBottom: "10px",
//   },

//   navBtn: {
//     background: "var(--card)",
//     color: "var(--text)",
//     border: "1px solid var(--border)",
//     padding: "6px 12px",
//     borderRadius: "6px",
//     cursor: "pointer",
//   },

//   topBar: {
//     padding: "10px",
//     borderBottom: "1px solid var(--border)",
//   },

//   runBtn: {
//     background: "#2563eb",
//     color: "white",
//     padding: "8px 16px",
//     border: "none",
//     borderRadius: "6px",
//     cursor: "pointer",
//   },

//   descBox: {
//     marginTop: "20px",
//   },

//   example: {
//     background: "var(--card)",
//     padding: "10px",
//     borderRadius: "6px",
//     border: "1px solid var(--border)",
//   },

//   badge: {
//     background: "#dcfce7",
//     color: "#15803d",
//     padding: "4px 10px",
//     borderRadius: "6px",
//     display: "inline-block",
//     marginBottom: "10px",
//   },

//   output: {
//     padding: "16px",
//     overflow: "auto",
//     height: "40%",
//     borderTop: "1px solid var(--border)",
//   },

//   resultCard: {
//     background: "var(--card)",
//     border: "1px solid var(--border)",
//     borderRadius: "10px",
//     padding: "14px",
//     marginBottom: "12px",
//     boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
//   },

//   resultHeader: {
//     display: "flex",
//     justifyContent: "space-between",
//     marginBottom: "8px",
//     fontWeight: "600",
//   },

//   resultRow: {
//     fontSize: "14px",
//     marginBottom: "4px",
//   }
// };