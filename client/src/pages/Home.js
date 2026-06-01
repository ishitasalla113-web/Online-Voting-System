import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">

      {/* HERO */}
      <section className="hero">
        <h1 className="hero-title">
          The Future of <span>Voting</span>
        </h1>

        <p className="hero-subtitle">
          A secure, fast, and transparent platform to create and manage elections.
        </p>

        <div className="hero-buttons">
          <Link to="/vote" className="btn primary">
            Vote Now
          </Link>
          <Link to="/create-election" className="btn secondary">
            Create Election
          </Link>
        </div>
      </section>

      {/* TRUST */}
      <section className="trust">
        Trusted • Secure • Real-time • Scalable
      </section>

      {/* FEATURES */}
      <section className="features">

        <div className="feature-card">
          <div className="icon">🔒</div>
          <h3>Secure Voting</h3>
          <p>End-to-end encryption ensures every vote is protected.</p>
        </div>

        <div className="feature-card">
          <div className="icon">⚡</div>
          <h3>Instant Results</h3>
          <p>Live results update instantly with no delay.</p>
        </div>

        <div className="feature-card">
          <div className="icon">🌍</div>
          <h3>Global Access</h3>
          <p>Vote from anywhere in the world securely.</p>
        </div>

        <div className="feature-card">
          <div className="icon">📊</div>
          <h3>Analytics</h3>
          <p>Detailed insights and voting breakdowns.</p>
        </div>

      </section>

      {/* STEPS */}
      <section className="steps">
        <h2>How it works</h2>

        <div className="step-grid">
          <div className="step">
            <h3>1. Create</h3>
            <p>Set up your election in seconds.</p>
          </div>

          <div className="step">
            <h3>2. Share</h3>
            <p>Send voting link to participants.</p>
          </div>

          <div className="step">
            <h3>3. Vote</h3>
            <p>Users vote securely from any device.</p>
          </div>

          <div className="step">
            <h3>4. Results</h3>
            <p>Track results live in real-time.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Start your first election today</h2>
        <p>No setup required. Launch in seconds.</p>

        <Link to="/create-election" className="btn primary big">
          Get Started 🚀
        </Link>
      </section>

    </div>
  );
}

export default Home;