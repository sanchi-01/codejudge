import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Roadmap from "./pages/Roadmap";
import Problems from "./pages/Problems";
import Leaderboard from "./pages/Leaderboard";
import EditorPage from "./pages/Editor";
import Profile from "./pages/Profile";

function App() {

  const [darkMode, setDarkMode] = useState(true);
    useEffect(() => {
    if (darkMode) {
    document.body.classList.add("dark");
    } else {
    document.body.classList.remove("dark");
    }
    }, [darkMode]);

  return (
    <BrowserRouter>
      <Routes>

        {/* Login */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Main pages */}
        <Route path="/home" element={<Home darkMode={darkMode} setDarkMode={setDarkMode} />} />
        <Route path="/roadmap" element={<Roadmap darkMode={darkMode} setDarkMode={setDarkMode} />} />

        {/* Problems */}
        <Route path="/problems" element={<Problems darkMode={darkMode} setDarkMode={setDarkMode} />} />

        {/* Leaderboard */}
        <Route path="/leaderboard" element={<Leaderboard darkMode={darkMode} setDarkMode={setDarkMode} />} />

        {/* Editor */}
        <Route path="/editor/:id" element={<EditorPage darkMode={darkMode} setDarkMode={setDarkMode} />} />

        {/* Profile */}
        <Route path="/profile" element={<Profile darkMode={darkMode} setDarkMode={setDarkMode} />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { useState } from "react";

// import Login from "./pages/Login";
// import Register from"./pages/Register";
// import Home from "./pages/Home";
// import Roadmap from "./pages/Roadmap";
// import Problems from "./pages/Problems";
// import Leaderboard from "./pages/Leaderboard";
// import EditorPage from "./pages/Editor";
// import Profile from "./pages/Profile";



// function App() {
//   const [darkMode, setDarkMode] = useState(true);
//   return (
//     <BrowserRouter>
//       <Routes>

//         {/* Login */}
//         <Route path="/" element={<Login />} />
//         <Route path="/register" element={<Register />}/>

//          <Route path="/home" element={<Home />} />
//          <Route path="/roadmap" element={<Roadmap />} />

//         {/* Problems Dashboard */}
//         <Route path="/problems" element={<Problems />} />

//         {/* Leaderboard */}
//         <Route path="/leaderboard" element={<Leaderboard />} />

//         {/* Editor with Dynamic Problem ID */}
//         <Route path="/editor/:id" element={<EditorPage />} />
//         {/* User Profile */}
//         <Route path="/profile" element={<Profile />} />


//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;
