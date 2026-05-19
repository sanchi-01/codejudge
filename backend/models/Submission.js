const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  problemId: mongoose.Schema.Types.ObjectId,
  status: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});


module.exports = mongoose.model("Submission", submissionSchema);