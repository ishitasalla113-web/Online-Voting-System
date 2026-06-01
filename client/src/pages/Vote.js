import { useEffect, useState } from "react";
import axios from "axios";

function Vote({ user, token, setUser }) {
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [voting, setVoting] = useState(false);

  // Fetch elections
  const fetchElections = async () => {
    try {
      const res = await axios.get("http://localhost:5000/election/live");
      setElections(res.data);
    } catch (err) {
      console.error("Error fetching elections:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchElections();
  }, []);

  // Handle vote
  const handleVote = async (election) => {
    if (!user || !token) {
      alert("You must be logged in to vote");
      return;
    }

    const now = new Date();

    if (now < new Date(election.start)) {
      alert("Election has not started yet");
      return;
    }

    if (now > new Date(election.end)) {
      alert("Election has already ended");
      return;
    }

    setVoting(true);

    try {
      await axios.post(
        "http://localhost:5000/election/vote",
        {
          electionId: election._id,
          candidateIndex: election.selectedCandidateIndex,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setUser({
        ...user,
        votedElections: [...(user.votedElections || []), election._id],
      });

      alert("Vote submitted successfully!");
      fetchElections();
    } catch (err) {
      alert(err.response?.data || "Error submitting vote");
    } finally {
      setVoting(false);
    }
  };

  if (loading) return <p className="title">Loading elections...</p>;

  return (
    <div className="container fade-in" style={{ flexDirection: "column", alignItems: "center" }}>
      <h2 className="title">Live Elections</h2>

      <p className="subtitle">
        Participate in ongoing elections and make your voice heard.
      </p>

      {elections.length === 0 && (
        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <h3>No Elections Yet</h3>
          <p style={{ color: "#6B7280" }}>
            Be the first to create one 🚀
          </p>
        </div>
      )}

      {elections.map((election) => {
        const alreadyVoted = user?.votedElections?.some(
          (id) => id.toString() === election._id
        );

        const now = new Date();
        const notStarted = now < new Date(election.start);
        const ended = now > new Date(election.end);

        // ✅ TOTAL VOTES
        const totalVotes = election.candidates.reduce(
          (sum, c) => sum + c.votes,
          0
        );

        return (
          <div key={election._id} className="election-card">
            
            {/* HEADER */}
            <h3 style={{ fontSize: "18px", fontWeight: "700" }}>
              {election.title}
            </h3>

            <p style={{ fontSize: "12px", color: "#6B7280", marginBottom: "10px" }}>
              {election.type} • Ends {new Date(election.end).toLocaleString()}
            </p>

            <p style={{ fontSize: "12px", color: "#6B7280" }}>
              Total Votes: {totalVotes}
            </p>

            {/* CANDIDATES */}
            {election.candidates.map((candidate, index) => {
              const percentage =
                totalVotes === 0
                  ? 0
                  : (candidate.votes / totalVotes) * 100;

              return (
                <div key={index}>
                  <div className="candidate">
                    <span>{candidate.name}</span>

                    <div className="flex" style={{ alignItems: "center" }}>
                      <span style={{ fontSize: "12px" }}>
                        {candidate.votes}
                      </span>

                      <button
                        onClick={() =>
                          handleVote({
                            ...election,
                            selectedCandidateIndex: index,
                          })
                        }
                        disabled={voting || alreadyVoted || notStarted || ended}
                        className="btn primary"
                        style={{
                          backgroundColor:
                            alreadyVoted || notStarted || ended
                              ? "#9CA3AF"
                              : "",
                        }}
                      >
                        {alreadyVoted
                          ? "Voted"
                          : notStarted
                          ? "Not Started"
                          : ended
                          ? "Ended"
                          : "Vote"}
                      </button>
                    </div>
                  </div>

                  {/* ✅ PROGRESS BAR */}
                  <div className="progress">
                    <div
                      className="progress-bar"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

export default Vote;