const express = require("express");
const Election = require("../models/Election");
const User = require("../models/User");
const jwt = require("jsonwebtoken");

const router = express.Router();
const JWT_SECRET = "your_secret_here";

// ================= CREATE =================
router.post("/create", async (req, res) => {
  try {
    const { title, type, category, start, end, candidates } = req.body;

    if (!title || !type || !start || !end) {
      return res.status(400).send("Missing required fields");
    }

    if (!candidates || candidates.length === 0) {
      return res.status(400).send("Candidates required");
    }

    // ✅ FIX TIMEZONE HERE
    const startDate = new Date(start);
    startDate.setMinutes(startDate.getMinutes() - startDate.getTimezoneOffset());

    const endDate = new Date(end);
    endDate.setMinutes(endDate.getMinutes() - endDate.getTimezoneOffset());

    const now = new Date();

    let status = "upcoming";
    if (now >= startDate && now <= endDate) status = "live";
    if (now > endDate) status = "ended";

    const formattedCandidates = candidates.map((c) => ({
      name: c.name,
      department: c.department || "",
      manifesto: c.manifesto || "",
      votes: 0,
    }));

    const election = new Election({
      title,
      type,
      category,
      start: startDate,
      end: endDate,
      status,
      candidates: formattedCandidates,
    });

    await election.save();

    res.json({ message: "Election Created", election });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// ================= VOTE =================
router.post("/vote", async (req, res) => {
  try {
    const { electionId, candidateIndex } = req.body;
    const election = await Election.findById(electionId);

    if (!election) return res.status(404).send("Election not found");

    const now = new Date();
    if (now < election.start) return res.status(400).send("Not started");
    if (now > election.end) return res.status(400).send("Ended");

    if (election.type === "Registered") {
      const auth = req.headers.authorization;
      if (!auth) return res.status(401).send("Login required");

      const token = auth.split(" ")[1];
      const decoded = jwt.verify(token, JWT_SECRET);

      const user = await User.findById(decoded.id);

      if (user.votedElections.includes(electionId))
        return res.status(400).send("Already voted");

      election.candidates[candidateIndex].votes++;
      await election.save();

      user.votedElections.push(election._id);
      await user.save();

      return res.json({ message: "Vote counted" });
    }

    // Public voting
    election.candidates[candidateIndex].votes++;
    await election.save();

    res.json({ message: "Vote counted" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// ================= LIVE =================
router.get("/live", async (req, res) => {
  try {
    const now = new Date();

    const elections = await Election.find({
      start: { $lte: now },
      end: { $gte: now },
    });

    res.json(elections);
  } catch (err) {
    res.status(500).send("Server Error");
  }
});

// ================= UPCOMING =================
router.get("/upcoming", async (req, res) => {
  try {
    const now = new Date();

    const elections = await Election.find({
      start: { $gt: now },
    });

    res.json(elections);
  } catch (err) {
    res.status(500).send("Server Error");
  }
});
// GET ended elections
router.get("/ended", async (req, res) => {
  try {
    const now = new Date();

    const elections = await Election.find({
      end: { $lt: now },
    });

    res.json(elections);
  } catch (err) {
    res.status(500).send("Server Error");
  }
});
// ================= ENDED ================= ✅ NEW
router.get("/ended", async (req, res) => {
  try {
    const now = new Date();

    const elections = await Election.find({
      end: { $lt: now },
    });

    res.json(elections);
  } catch (err) {
    res.status(500).send("Server Error");
  }
});

module.exports = router;