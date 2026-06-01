const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  votedElections: [{ type: mongoose.Schema.Types.ObjectId, ref: "Election" }],
});

module.exports = mongoose.model("User", userSchema);