
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

export default function Problems({ darkMode, setDarkMode }) {

  const navigate = useNavigate();

  const [problems, setProblems] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [solvedIds, setSolvedIds] = useState([]);

  // Fetch all problems
  useEffect(() => {
    fetch("http://localhost:5000/api/problems")
      .then(res => res.json())
      .then(data => setProblems(data))
      .catch(err => console.log(err));
  }, []);

  // Fetch solved problems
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

  // Filter logic
  const filteredProblems = problems.filter((problem) => {
    const matchSearch = (problem.title || "")
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchDifficulty = filter === "All" || problem.difficulty === filter;
    return matchSearch && matchDifficulty;
  });

  const getDifficultyStyle = (difficulty) => {
    if (darkMode) {
      if (difficulty === "Easy") return { background: "#064e3b", color: "#34d399" };
      if (difficulty === "Medium") return { background: "#78350f", color: "#fbbf24" };
      return { background: "#7f1d1d", color: "#f87171" };
    } else {
      if (difficulty === "Easy") return { background: "#dcfce7", color: "#15803d" };
      if (difficulty === "Medium") return { background: "#fef9c3", color: "#92400e" };
      return { background: "#fee2e2", color: "#b91c1c" };
    }
  };

  return (
    <>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <div style={styles.page}>
        <div style={styles.container}>

          <h2 style={styles.heading}>Problems</h2>

          {/* Search + Filter */}
          <div style={styles.topBar}>
            <input
              type="text"
              placeholder="Search problem..."
              style={styles.search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div style={styles.filters}>
              <button style={styles.filterBtn} onClick={() => setFilter("All")}>All</button>
              <button style={{ ...styles.filterBtn, ...getDifficultyStyle("Easy") }} onClick={() => setFilter("Easy")}>Easy</button>
              <button style={{ ...styles.filterBtn, ...getDifficultyStyle("Medium") }} onClick={() => setFilter("Medium")}>Medium</button>
              <button style={{ ...styles.filterBtn, ...getDifficultyStyle("Hard") }} onClick={() => setFilter("Hard")}>Hard</button>
            </div>
          </div>

          {/* Table */}
          <table style={styles.table}>
            <thead>
              <tr style={styles.headRow}>
                <th style={styles.th}>#</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Title</th>
                <th style={styles.th}>Difficulty</th>
                <th style={styles.th}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredProblems.map((problem, index) => (
                <tr key={problem._id} style={styles.row}>

                  <td style={styles.td}>{index + 1}</td>

                  <td style={styles.tdStatus}>
                    {solvedIds.includes(problem._id) ? "✔" : ""}
                  </td>

                  <td style={styles.tdTitle}>{problem.title}</td>

                  <td style={styles.tdDifficulty}>
                    <span style={{ ...styles.badge, ...getDifficultyStyle(problem.difficulty) }}>
                      ● {problem.difficulty}
                    </span>
                  </td>

                  <td style={styles.tdAction}>
                    <button
                      style={styles.solveBtn}
                      onClick={() => navigate(`/editor/${problem._id}`)}
                    >
                      Solve
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>

        </div>
      </div>
    </>
  );
}

const styles = {
  page: {
    background: "var(--bg)",
    minHeight: "100vh",
    padding: "30px",
    fontFamily: "Inter, sans-serif",
    color: "var(--text)"
  },
  container: {
    maxWidth: "1400px",
    width: "95%",
    margin: "0 auto",
    background: "var(--card)",
    borderRadius: "10px",
    padding: "25px",
    border: "1px solid var(--border)"
  },
  heading: {
    marginBottom: "20px",
    fontWeight: "600"
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px"
  },
  search: {
    padding: "8px 12px",
    borderRadius: "6px",
    border: "1px solid var(--border)",
    background: "var(--bg)",
    color: "var(--text)",
    width: "250px"
  },
  filters: {
    display: "flex",
    gap: "10px"
  },
  filterBtn: {
    border: "1px solid var(--border)",
    padding: "6px 12px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "500"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse"
  },
  headRow: {
    borderBottom: "1px solid var(--border)"
  },
  th: {
    textAlign: "left",
    padding: "12px"
  },
  row: {
    borderBottom: "1px solid var(--border)",
    height: "50px",
    transition: "0.2s"
  },
  td: {
    padding: "12px"
  },
  tdStatus: {
    padding: "12px",
    color: "#22c55e",
    fontWeight: "700"
  },
  tdTitle: {
    padding: "12px",
    fontWeight: "500"
  },
  tdDifficulty: {
    padding: "12px"
  },
  tdAction: {
    padding: "12px"
  },
  badge: {
    padding: "4px 10px",
    borderRadius: "6px",
    fontSize: "12px",
    fontWeight: "600"
  },
  solveBtn: {
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: "7px 16px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600"
  }
};
// import { useNavigate } from "react-router-dom";
// import { useState, useEffect } from "react";
// import Navbar from "../components/Navbar";

// export default function Problems({ darkMode, setDarkMode }) {

//   const navigate = useNavigate();

//   const [problems, setProblems] = useState([]);
//   const [search, setSearch] = useState("");
//   const [filter, setFilter] = useState("All");

//   // Fetch from backend
//   useEffect(() => {
//     fetch("http://localhost:5000/api/problems")
//       .then(res => res.json())
//       .then(data => setProblems(data))
//       .catch(err => console.log(err));
//   }, []);

//   // Filter logic
//   const filteredProblems = problems.filter((problem) => {

//     const matchSearch = (problem.title || "")
//       .toLowerCase()
//       .includes(search.toLowerCase());

//     const matchDifficulty =
//       filter === "All" || problem.difficulty === filter;

//     return matchSearch && matchDifficulty;
//   });

//   const getDifficultyStyle = (difficulty) => {

//     if (darkMode) {

//       if (difficulty === "Easy")
//         return { background: "#064e3b", color: "#34d399" };

//       if (difficulty === "Medium")
//         return { background: "#78350f", color: "#fbbf24" };

//       return { background: "#7f1d1d", color: "#f87171" };

//     } else {

//       if (difficulty === "Easy")
//         return { background: "#dcfce7", color: "#15803d" };

//       if (difficulty === "Medium")
//         return { background: "#fef9c3", color: "#92400e" };

//       return { background: "#fee2e2", color: "#b91c1c" };
//     }
//   };

//   return (
//     <>
//       <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

//       <div style={styles.page}>
//         <div style={styles.container}>

//           <h2 style={styles.heading}>Problems</h2>

//           {/* Search + Filter */}
//           <div style={styles.topBar}>

//             <input
//               type="text"
//               placeholder="Search problem..."
//               style={styles.search}
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />

//             <div style={styles.filters}>

//               <button style={styles.filterBtn} onClick={() => setFilter("All")}>
//                 All
//               </button>

//               <button
//                 style={{ ...styles.filterBtn, ...getDifficultyStyle("Easy") }}
//                 onClick={() => setFilter("Easy")}
//               >
//                 Easy
//               </button>

//               <button
//                 style={{ ...styles.filterBtn, ...getDifficultyStyle("Medium") }}
//                 onClick={() => setFilter("Medium")}
//               >
//                 Medium
//               </button>

//               <button
//                 style={{ ...styles.filterBtn, ...getDifficultyStyle("Hard") }}
//                 onClick={() => setFilter("Hard")}
//               >
//                 Hard
//               </button>

//             </div>
//           </div>

//           {/* Table */}
//           <table style={styles.table}>

//             <thead>
//               <tr style={styles.headRow}>
//                 <th style={styles.th}>#</th>
//                 <th style={styles.th}>Status</th>
//                 <th style={styles.th}>Title</th>
//                 <th style={styles.th}>Difficulty</th>
//                 <th style={styles.th}>Action</th>
//               </tr>
//             </thead>

//             <tbody>

//               {filteredProblems.map((problem, index) => (

//                 <tr key={problem._id} style={styles.row}>

//                   <td style={styles.td}>{index + 1}</td>

//                   <td style={styles.tdStatus}>
//                     {problem.solved ? "✔" : ""}
//                   </td>

//                   <td style={styles.tdTitle}>{problem.title}</td>

//                   <td style={styles.tdDifficulty}>
//                     <span
//                       style={{
//                         ...styles.badge,
//                         ...getDifficultyStyle(problem.difficulty)
//                       }}
//                     >
//                       ● {problem.difficulty}
//                     </span>
//                   </td>

//                   <td style={styles.tdAction}>

//                     <button
//                       style={styles.solveBtn}
//                       onClick={() => navigate(`/editor/${problem._id}`)}  // ✅ FIXED
//                     >
//                       Solve
//                     </button>

//                   </td>

//                 </tr>

//               ))}

//             </tbody>

//           </table>

//         </div>
//       </div>
//     </>
//   );
// }

// const styles = {

//   page: {
//     background: "var(--bg)",
//     minHeight: "100vh",
//     padding: "30px",
//     fontFamily: "Inter, sans-serif",
//     color: "var(--text)"
//   },

//   container: {
//     maxWidth: "1400px",
//     width: "95%",
//     margin: "0 auto",
//     background: "var(--card)",
//     borderRadius: "10px",
//     padding: "25px",
//     border: "1px solid var(--border)"
//   },

//   heading: {
//     marginBottom: "20px",
//     fontWeight: "600"
//   },

//   topBar: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: "20px"
//   },

//   search: {
//     padding: "8px 12px",
//     borderRadius: "6px",
//     border: "1px solid var(--border)",
//     background: "var(--bg)",
//     color: "var(--text)",
//     width: "250px"
//   },

//   filters: {
//     display: "flex",
//     gap: "10px"
//   },

//   filterBtn: {
//     border: "1px solid var(--border)",
//     padding: "6px 12px",
//     borderRadius: "6px",
//     cursor: "pointer",
//     fontWeight: "500"
//   },

//   table: {
//     width: "100%",
//     borderCollapse: "collapse"
//   },

//   headRow: {
//     borderBottom: "1px solid var(--border)"
//   },

//   th: {
//     textAlign: "left",
//     padding: "12px"
//   },

//   row: {
//     borderBottom: "1px solid var(--border)",
//     height: "50px",
//     transition: "0.2s"
//   },

//   td: {
//     padding: "12px"
//   },

//   tdStatus: {
//     padding: "12px",
//     color: "#22c55e",
//     fontWeight: "700"
//   },

//   tdTitle: {
//     padding: "12px",
//     fontWeight: "500"
//   },

//   tdDifficulty: {
//     padding: "12px"
//   },

//   tdAction: {
//     padding: "12px"
//   },

//   badge: {
//     padding: "4px 10px",
//     borderRadius: "6px",
//     fontSize: "12px",
//     fontWeight: "600"
//   },

//   solveBtn: {
//     background: "#2563eb",
//     color: "white",
//     border: "none",
//     padding: "7px 16px",
//     borderRadius: "6px",
//     cursor: "pointer",
//     fontWeight: "600"
//   }

// };