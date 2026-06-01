import { useState } from "react";
import axios from "axios";

function ElectionForm({ type, access }) {
  const [title, setTitle] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");

  const [candidates, setCandidates] = useState([
    { name: "", department: "", manifesto: "" },
  ]);

  const [loading, setLoading] = useState(false);

  // ================= CANDIDATES =================
  const addCandidate = () => {
    setCandidates([
      ...candidates,
      { name: "", department: "", manifesto: "" },
    ]);
  };

  const removeCandidate = (index) => {
    if (candidates.length === 1) return;
    setCandidates(candidates.filter((_, i) => i !== index));
  };

  const handleCandidateChange = (index, field, value) => {
    const updated = [...candidates];
    updated[index][field] = value;
    setCandidates(updated);
  };

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !start || !end) {
      return alert("Please fill all required fields");
    }

    if (new Date(start) >= new Date(end)) {
      return alert("End date must be after start date");
    }

    if (candidates.some((c) => !c.name)) {
      return alert("All candidates must have a name");
    }

    setLoading(true);

    try {
      await axios.post("http://localhost:5000/election/create", {
        type,
        access,
        title,
        start,
        end,
        candidates,
      });

      alert("Election created successfully 🚀");

      // Reset
      setTitle("");
      setStart("");
      setEnd("");
      setCandidates([{ name: "", department: "", manifesto: "" }]);
    } catch (err) {
      alert(err.response?.data || "Error creating election");
    }

    setLoading(false);
  };

  return (
    <div className="card fade-in">
      <form onSubmit={handleSubmit}>
        
        {/* HEADER */}
        <h3 className="title">🗳 Create Election</h3>
        <p className="subtitle">
          {type} • {access} Voting
        </p>

        {/* TITLE */}
        <label>Election Title *</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Student Council Election"
        />

        {/* DATES */}
        <div className="date-row">
          <div>
            <label>Start Date *</label>
            <input
              type="datetime-local"
              value={start}
              onChange={(e) => setStart(e.target.value)}
            />
          </div>

          <div>
            <label>End Date *</label>
            <input
              type="datetime-local"
              value={end}
              onChange={(e) => setEnd(e.target.value)}
            />
          </div>
        </div>

        {/* CANDIDATES */}
        <h4 style={{ marginTop: "15px" }}>Candidates</h4>

        {candidates.map((candidate, index) => (
          <div key={index} className="candidate-card">

            <div className="flex">
              <input
                placeholder="Name *"
                value={candidate.name}
                onChange={(e) =>
                  handleCandidateChange(index, "name", e.target.value)
                }
              />

              <input
                placeholder="Department"
                value={candidate.department}
                onChange={(e) =>
                  handleCandidateChange(index, "department", e.target.value)
                }
              />
            </div>

            <textarea
              placeholder="Manifesto (optional)"
              value={candidate.manifesto}
              onChange={(e) =>
                handleCandidateChange(index, "manifesto", e.target.value)
              }
            />

            <div style={{ textAlign: "right" }}>
              <button
                type="button"
                className="btn danger"
                onClick={() => removeCandidate(index)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        {/* ADD BUTTON */}
        <button
          type="button"
          className="btn secondary"
          onClick={addCandidate}
        >
          + Add Candidate
        </button>

        {/* SUBMIT */}
        <button
          type="submit"
          className="btn primary"
          style={{ marginTop: "20px", width: "100%" }}
          disabled={loading}
        >
          {loading ? "Creating..." : "Create Election 🚀"}
        </button>
      </form>
    </div>
  );
}

export default ElectionForm;