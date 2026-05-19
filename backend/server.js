const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const jwt = require("jsonwebtoken");


const app = express();


// Built-in middleware
app.use(cors());
app.use(express.json());


// Custom middleware (IMPORTANT for marks)
app.use((req, res, next) => {
  console.log("Request:", req.method, req.url);
  next();
});


// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/codejudge")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));


// Routes
// top
const authRoutes = require("./routes/auth");
const problemRoutes = require("./routes/problems");

// later
app.use("/api/auth", authRoutes);
app.use("/api/problems", problemRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/problems", problemRoutes);


// JWT Middleware (for protected routes)
function authMiddleware(req, res, next) {
  const token = req.headers["authorization"];

  if (!token) {
    return res.status(401).json({ msg: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, "secret123");
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ msg: "Invalid token" });
  }
}


// Test route
app.get("/", (req, res) => {
  res.send("Backend working 🚀");
});


// Protected route (VERY IMPORTANT)
app.get("/api/profile", authMiddleware, (req, res) => {
  res.json({
    message: "Protected route accessed",
    user: req.user
  });
});


// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});