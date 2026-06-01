import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import CreateElection from "./pages/CreateElection";
import Vote from "./pages/Vote";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("user"))
  );
  const [token, setToken] = useState(() =>
    localStorage.getItem("token")
  );

  useEffect(() => {
    if (user && token) {
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    }
  }, [user, token]);

  return (
    <BrowserRouter>
      <Navbar user={user} setUser={setUser} setToken={setToken} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create-election" element={<CreateElection />} />
        <Route
          path="/vote"
          element={<Vote user={user} token={token} setUser={setUser} />}
        />
        <Route
          path="/login"
          element={<Login setUser={setUser} setToken={setToken} />}
        />
        <Route path="/signup" element={<Signup />} />
      </Routes>

      <Footer /> {/* 👈 THIS WAS MISSING */}
    </BrowserRouter>
  );
}

export default App;