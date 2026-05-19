const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,

  //  ADD THIS
  solvedProblems: {
    type: [String], // problem IDs
    default: []
  }
});

module.exports = mongoose.model("User", userSchema);