import { Link, useNavigate } from "react-router-dom";

function Navbar({ user, setUser, setToken }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      {/* LEFT */}
      <div className="nav-left">
        <Link to="/" className="logo">
          🗳 VoteMaster
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/create-election">Create</Link>
          <Link to="/vote">Vote</Link>
        </div>
      </div>

      {/* RIGHT */}
      <div className="nav-right">
        {!user ? (
          <>
            <Link to="/login" className="nav-btn">
              Login
            </Link>
            <Link to="/signup" className="nav-btn primary">
              Signup
            </Link>
          </>
        ) : (
          <>
            <span className="user-name">
              👋 {user.name}
            </span>

            <button onClick={handleLogout} className="btn danger">
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;