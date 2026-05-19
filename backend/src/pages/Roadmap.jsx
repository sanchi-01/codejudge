import Navbar from "../components/Navbar";

// export default function Roadmap() {
export default function Roadmap({ darkMode, setDarkMode }) {

  const topics = [
    "Arrays",
    "Strings",
    "Hash Maps",
    "Two Pointers",
    "Stack",
    "Binary Search",
    "Recursion",
    "Trees",
    "Graphs",
    "Dynamic Programming"
  ];

  return (
    <>
    <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <div style={styles.container}>

        <h1 style={styles.title}>DSA Learning Roadmap</h1>
        <p style={styles.subtitle}>
          Follow this roadmap to master Data Structures & Algorithms.
        </p>

        <div style={styles.grid}>
          {topics.map((topic, index) => (
            <div key={index} style={styles.card}>
              <span style={styles.number}>{index + 1}</span>
              <h3>{topic}</h3>
            </div>
          ))}
        </div>

      </div>
    </>
  );
}

const styles = {

container:{
padding:"40px",
background:"var(--bg)",
minHeight:"100vh",
color:"var(--text)",
fontFamily:"Inter"
},

title:{
fontSize:"36px",
fontWeight:"700",
marginBottom:"10px"
},

subtitle:{
color:"var(--muted)",
marginBottom:"30px"
},

grid:{
display:"grid",
gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",
gap:"20px"
},

card:{
background:"var(--card)",
padding:"25px",
borderRadius:"10px",
border:"1px solid var(--border)"
},

number:{
fontSize:"14px",
color:"#60a5fa"
}

};

// const styles = {

//   container:{
//     padding:"40px",
//     background:"#0f172a",
//     minHeight:"100vh",
//     color:"white",
//     fontFamily:"Inter"
//   },

//   title:{
//     fontSize:"36px",
//     fontWeight:"700",
//     marginBottom:"10px"
//   },

//   subtitle:{
//     color:"#94a3b8",
//     marginBottom:"30px"
//   },

//   grid:{
//     display:"grid",
//     gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",
//     gap:"20px"
//   },

//   card:{
//     background:"#020617",
//     padding:"25px",
//     borderRadius:"10px",
//     border:"1px solid #1e293b"
//   },

//   number:{
//     fontSize:"14px",
//     color:"#60a5fa"
//   }
// };