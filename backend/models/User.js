const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,

  solvedProblems: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Problem"   
  }]
});

module.exports = mongoose.model("User", userSchema);