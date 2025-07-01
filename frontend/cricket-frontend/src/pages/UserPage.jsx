import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Teams from "../components/Teams";
import Matches from "../components/Matches";
import Players from "../components/Player";
import Leaderboard from "../components/Leaderboard";


function UserPage() {
  const [activeTab, setActiveTab] = useState("Teams");

  const renderComponent = () => {
    switch (activeTab) {
      case "Teams":
        return <Teams />;
      case "Matches":
        return <Matches />;
      case "Players":
        return <Players />;
      case "Leaderboard":
        return <Leaderboard />;
      default:
        return <Teams />;
    }
  };

  return (
    <div>
      <Navbar setActiveTab={setActiveTab} activeTab={activeTab} />
      <div className="main-content">{renderComponent()}</div>
    </div>
  );
}

export default UserPage;
