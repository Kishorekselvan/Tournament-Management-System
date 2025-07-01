import React from "react";
import "../styles/Navbar.css";

const AdminNavbar = ({ setActiveTab, activeTab }) => {
  const tabs = ["Teams", "Matches", "Players", "Leaderboard", "Umpires"]; // Added "Umpires"

  return (
    <nav className="navbar">
      <div className="navbar-title">IPL</div>
      <div className="navbar-links">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`nav-button ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default AdminNavbar;
