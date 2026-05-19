const mongoose = require("mongoose");

const problemSchema = new mongoose.Schema({
  title: String,
  difficulty: String,
  description: String,
  testCases: [
    {
      input: String,
      output: String
    }
  ]
});

module.exports = mongoose.model("Problem", problemSchema);