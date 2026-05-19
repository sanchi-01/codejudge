
import { useNavigate } from "react-router-dom";

export default function Navbar({ darkMode, setDarkMode }) {

const navigate = useNavigate();

return (

<nav
style={{
display:"flex",
justifyContent:"space-between",
alignItems:"center",
padding:"14px 40px",
background: darkMode ? "#020617" : "#ffffff",
color: darkMode ? "white" : "black",
borderBottom: darkMode
? "1px solid #1e293b"
: "1px solid #e5e7eb",
fontFamily:"Inter, sans-serif"
}}
>

{/* LEFT SIDE */}
<h2
style={{cursor:"pointer"}}
onClick={()=>navigate("/home")}
>
CodeJudge
</h2>

{/* RIGHT SIDE */}
<div style={{display:"flex",gap:"25px",alignItems:"center"}}>

<span style={styles.link} onClick={()=>navigate("/home")}>
Home
</span>

<span style={styles.link} onClick={()=>navigate("/problems")}>
Problems
</span>

<span style={styles.link} onClick={()=>navigate("/leaderboard")}>
Leaderboard
</span>

<span style={styles.link} onClick={()=>navigate("/profile")}>
Profile
</span>

<span style={styles.link} onClick={()=>navigate("/")}>
Logout
</span>

<button
onClick={() => setDarkMode(!darkMode)}
style={styles.toggle}
>
{darkMode ? "🌞" : "🌙"}
</button>
</div>

</nav>

);

}

const styles = {

link:{
cursor:"pointer",
fontWeight:"500"
},

toggle:{
background:"none",
border:"none",
fontSize:"20px",
cursor:"pointer"
}

};
// import { Link, useNavigate } from "react-router-dom";

// // export default function Navbar() {
// export default function Navbar({ darkMode, setDarkMode }) {
//   const navigate = useNavigate();

//   return (
//     <div style={styles.nav}>
      
//       {/* Logo */}
//       <h2 style={styles.logo} onClick={() => navigate("/home")}>
//         CodeJudge
//       </h2>

//       {/* Links */}
//       <div style={styles.links}>
//         <Link to="/problems" style={styles.link}>Problems</Link>
//         <Link to="/leaderboard" style={styles.link}>Leaderboard</Link>
//         <Link to="/profile" style={styles.link}>Profile</Link>
//         <Link to="/" style={styles.link}>Logout</Link>

//       </div>

//     </div>
//   );
// }

// const styles = {
//   nav: {
//     height: "60px",
    //background: "white",
//     borderBottom: "1px solid #e5e7eb",
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     padding: "0 40px",
//   },

//   logo: {
//     color: "#2563eb",
//     cursor: "pointer",
//   },

//   links: {
//     display: "flex",
//     gap: "25px",
//   },

//   link: {
//     textDecoration: "none",
//     color: "#374151",
//     fontWeight: "500",
//   },
// };
