const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const electionRoutes = require("./routes/electionRoutes");
const authRoutes = require("./routes/authRoutes");  // <-- add this

const app = express();

app.use(cors());
app.use(express.json());

// Use routes
app.use("/election", electionRoutes);
app.use("/auth", authRoutes);   // <-- add this

mongoose.connect("mongodb://127.0.0.1:27017/voting");

app.listen(5000, () => {
  console.log("Server running on port 5000");
});