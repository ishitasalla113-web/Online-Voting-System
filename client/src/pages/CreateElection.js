import { useState } from "react";
import ElectionForm from "../components/ElectionForm";

function CreateElection() {
  const [step, setStep] = useState(1);
  const [accessType, setAccessType] = useState("");
  const [category, setCategory] = useState("");

  // Step 1 → Access Type
  const handleAccessSelect = (type) => {
    setAccessType(type);
    setStep(2);
  };

  // Step 2 → Category
  const handleCategorySelect = (cat) => {
    setCategory(cat);
    setStep(3);
  };

  return (
    <div className="container fade-in">

      {/* STEP 1 */}
      {step === 1 && (
        <div className="card">
          <h2 className="title">Choose Voting Access</h2>
          <p className="subtitle">
            Select who can participate in this election.
          </p>

          <div className="flex center">
            <button
              onClick={() => handleAccessSelect("Public")}
              className="btn btn-primary"
            >
              🌍 Public Polling
            </button>

            <button
              onClick={() => handleAccessSelect("Registered")}
              className="btn btn-secondary"
            >
              🔐 Registered Voters
            </button>
          </div>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div className="card">
          <h2 className="title">Select Election Category</h2>
          <p className="subtitle">
            Choose the type of election you want to create.
          </p>

          <div className="flex wrap center">
            {[
              "Government",
              "Organization",
              "School",
              "Corporate",
              "Community",
              "University",
            ].map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategorySelect(cat)}
                className="btn btn-primary"
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            className="btn btn-ghost back-btn"
            onClick={() => setStep(1)}
          >
            ← Back
          </button>
        </div>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <div className="card">
          <h2 className="title">Create {category} Election</h2>
          <p className="subtitle">
            Access Type: <strong>{accessType}</strong>
          </p>

          <ElectionForm type={category} access={accessType} />
    
          <button
            className="btn btn-ghost back-btn"
            onClick={() => setStep(2)}
          >
            ← Back
          </button>
        </div>
      )}
    </div>
  );
}

export default CreateElection;