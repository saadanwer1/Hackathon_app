import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("hm_token");
    if (!token) {
      navigate("/login");
      return;
    }
    
    axios.get("http://localhost:4000/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setUser(res.data.user))
    .catch(() => {
        localStorage.removeItem("hm_token");
        navigate("/login");
    });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("hm_token");
    navigate("/login");
  };

  return (
    <div className="container text-center mt-5">
      <h2 className="text-success">Welcome to HealthMate</h2>
      {user ? (
        <p className="mt-3">Logged in as <strong>{user.name}</strong> ({user.email})</p>
      ) : (
        <p>Loading...</p>
      )}
      <button onClick={handleLogout} className="btn btn-outline-danger mt-4">
        Logout
      </button>
    </div>
  );
}