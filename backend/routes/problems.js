const express = require("express");
const router = express.Router();
const Problem = require("../models/Problem");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const Submission = require("../models/Submission");


// ✅ GET all problems
router.get("/", async (req, res) => {
  try {
    const problems = await Problem.find();
    res.json(problems);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching problems" });
  }
});


// ✅ SUBMIT solution
router.post("/submit", async (req, res) => {
  try {
    const token = req.headers.authorization;
    const decoded = jwt.verify(token, "secret123");

    const { problemId } = req.body;

    const user = await User.findById(decoded.id);

    // ✅ prevent duplicate submissions
    const already = await Submission.findOne({
      userId: decoded.id,
      problemId
    });

    if (!already) {
      await Submission.create({
        userId: decoded.id,
        problemId,
        status: "passed"
      });
    }

    // ✅ update solved problems
    if (!user.solvedProblems.includes(problemId)) {
      user.solvedProblems.push(problemId);
      await user.save();
    }

    res.json({ msg: "Saved" });

  } catch (err) {
    res.status(401).json({ msg: "Error saving" });
  }
});


// ✅ LEADERBOARD
router.get("/leaderboard", async (req, res) => {
  try {
    const users = await User.find().select("-password");

    const sorted = users.sort(
      (a, b) => b.solvedProblems.length - a.solvedProblems.length
    );

    res.json(sorted);
  } catch (err) {
    res.status(500).json({ msg: "Error" });
  }
});


// ✅ PROFILE (current user)
router.get("/me", async (req, res) => {
  try {
    const token = req.headers.authorization;
    const decoded = jwt.verify(token, "secret123");

    //  const user = await User.findById(decoded.id)
    //   .populate("solvedProblems", "title difficulty") 
    //   .select("-password");

    // const user = await User.findById(decoded.id).select("-password");
  const user = await User.findById(decoded.id)
  .populate('solvedProblems')
  .select('-password');
    res.json(user);

  } catch {
    res.status(401).json({ msg: "Error" });
  }
});


// ✅ GET single problem (ALWAYS LAST)
router.get("/:id", async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id);
    res.json(problem);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching problem" });
  }
});


module.exports = router;