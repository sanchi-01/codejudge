import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer style={styles.footer}>

      <div style={styles.container}>

        <div style={styles.left}>
          <h3 style={styles.logo}>CodeJudge</h3>
          <p style={styles.text}>
            Practice coding problems, improve problem-solving skills,
            and prepare for technical interviews.
          </p>
        </div>

        <div style={styles.links}>
          <h4 style={styles.heading}>Explore</h4>
          <Link to="/problems" style={styles.link}>Problems</Link>
          <Link to="/roadmap" style={styles.link}>Roadmap</Link>
          <Link to="/leaderboard" style={styles.link}>Leaderboard</Link>
        </div>

        <div style={styles.links}>
          <h4 style={styles.heading}>Resources</h4>
          <Link to="/" style={styles.link}>Docs</Link>
          <Link to="/" style={styles.link}>GitHub</Link>
          <Link to="/" style={styles.link}>Contact</Link>
        </div>

      </div>

      <div style={styles.bottom}>
        © {new Date().getFullYear()} CodeJudge • Built for coding practice
      </div>

    </footer>
  );
}

const styles = {

footer:{
marginTop:"80px",
borderTop:"1px solid var(--border)",
background:"transparent",
color:"var(--text)",
padding:"40px 20px 20px"
},

container:{
maxWidth:"1200px",
margin:"0 auto",
display:"flex",
justifyContent:"space-between",
flexWrap:"wrap",
gap:"40px"
},

left:{
maxWidth:"300px"
},

logo:{
marginBottom:"10px",
color:"var(--text)",
fontWeight:"700"
},

text:{
fontSize:"14px",
color:"var(--muted)"
},

links:{
display:"flex",
flexDirection:"column",
gap:"8px"
},

heading:{
fontSize:"14px",
marginBottom:"6px",
color:"var(--text)"
},

link:{
textDecoration:"none",
color:"var(--muted)",
fontSize:"14px",
transition:"0.2s"
},

bottom:{
marginTop:"30px",
textAlign:"center",
fontSize:"13px",
color:"var(--muted)",
borderTop:"1px solid var(--border)",
paddingTop:"15px"
}

};
// export default function Footer() {
//   return (
//     <footer style={styles.footer}>

//       <div style={styles.container}>

//         <div style={styles.left}>
//           <h3 style={styles.logo}>CodeJudge</h3>
//           <p style={styles.text}>
//             Practice coding problems, improve problem-solving skills,
//             and prepare for technical interviews.
//           </p>
//         </div>

//         <div style={styles.links}>
//           <h4 style={styles.heading}>Explore</h4>
//           <a href="/problems" style={styles.link}>Problems</a>
//           <a href="/roadmap" style={styles.link}>Roadmap</a>
//           <a href="/leaderboard" style={styles.link}>Leaderboard</a>
//         </div>

//         <div style={styles.links}>
//           <h4 style={styles.heading}>Resources</h4>
//           <a href="#" style={styles.link}>Docs</a>
//           <a href="#" style={styles.link}>GitHub</a>
//           <a href="#" style={styles.link}>Contact</a>
//         </div>

//       </div>

//       <div style={styles.bottom}>
//         © {new Date().getFullYear()} CodeJudge • Built for coding practice
//       </div>

//     </footer>
//   );
// }

// const styles = {

// footer:{
// marginTop:"80px",
// borderTop:"1px solid var(--border)",
// background:"transparent",   // important fix
// color:"var(--text)",
// padding:"40px 20px 20px"
// },

// container:{
// maxWidth:"1200px",
// margin:"0 auto",
// display:"flex",
// justifyContent:"space-between",
// flexWrap:"wrap",
// gap:"40px"
// },

// left:{
// maxWidth:"300px"
// },

// logo:{
// marginBottom:"10px",
// color:"var(--text)",
// fontWeight:"700"
// },

// text:{
// fontSize:"14px",
// color:"var(--muted)"
// },

// links:{
// display:"flex",
// flexDirection:"column",
// gap:"8px"
// },

// heading:{
// fontSize:"14px",
// marginBottom:"6px",
// color:"var(--text)"
// },

// link:{
// textDecoration:"none",
// color:"var(--muted)",
// fontSize:"14px",
// transition:"0.2s"
// },

// bottom:{
// marginTop:"30px",
// textAlign:"center",
// fontSize:"13px",
// color:"var(--muted)",
// borderTop:"1px solid var(--border)",
// paddingTop:"15px"
// }

// };
// // export default function Footer() {
// //   return (
// //     <footer style={styles.footer}>

// //       <div style={styles.container}>

// //         <div style={styles.left}>
// //           <h3 style={styles.logo}>CodeJudge</h3>
// //           <p style={styles.text}>
// //             Practice coding problems, improve problem-solving skills,
// //             and prepare for technical interviews.
// //           </p>
// //         </div>

// //         <div style={styles.links}>
// //           <h4 style={styles.heading}>Explore</h4>
// //           <a href="/problems" style={styles.link}>Problems</a>
// //           <a href="/roadmap" style={styles.link}>Roadmap</a>
// //           <a href="/leaderboard" style={styles.link}>Leaderboard</a>
// //         </div>

// //         <div style={styles.links}>
// //           <h4 style={styles.heading}>Resources</h4>
// //           <a href="#" style={styles.link}>Docs</a>
// //           <a href="#" style={styles.link}>GitHub</a>
// //           <a href="#" style={styles.link}>Contact</a>
// //         </div>

// //       </div>

// //       <div style={styles.bottom}>
// //         © {new Date().getFullYear()} CodeJudge • Built for coding practice
// //       </div>

// //     </footer>
// //   );
// // }

// // const styles = {

// // footer:{
// // marginTop:"80px",
// // borderTop:"1px solid var(--border)",
// // background:"var(--card)",
// // padding:"40px 20px 20px 20px"
// // },

// // container:{
// // maxWidth:"1200px",
// // margin:"0 auto",
// // display:"flex",
// // justifyContent:"space-between",
// // flexWrap:"wrap",
// // gap:"40px"
// // },

// // left:{
// // maxWidth:"300px"
// // },

// // logo:{
// // marginBottom:"10px"
// // },

// // text:{
// // fontSize:"14px",
// // color:"var(--muted)"
// // },

// // links:{
// // display:"flex",
// // flexDirection:"column",
// // gap:"8px"
// // },

// // heading:{
// // fontSize:"14px",
// // marginBottom:"6px"
// // },

// // link:{
// // textDecoration:"none",
// // color:"var(--muted)",
// // fontSize:"14px"
// // },

// // bottom:{
// // marginTop:"30px",
// // textAlign:"center",
// // fontSize:"13px",
// // color:"var(--muted)"
// // }

// // };