const mongoose = require("mongoose");

const electionSchema = new mongoose.Schema({
  title: String,
  type: String,
  category: String, // ✅ added
  start: Date,
  end: Date,
  status: String,
  candidates: [
    {
      name: String,
      department: String,
      manifesto: String,
      votes: Number,
    },
  ],
});

module.exports = mongoose.model("Election", electionSchema);