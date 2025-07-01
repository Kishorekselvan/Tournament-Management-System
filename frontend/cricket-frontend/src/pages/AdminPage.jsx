import React, { useState } from "react";
import AdminNavbar from "../components/AdminNavbar";
import AdminTeams from "../components/AdminTeams";
import AdminMatches from "../components/AdminMatch";
import AdminPlayers from "../components/AdminPlayer1";
import Leaderboard from "../components/Leaderboard";
import Umpire from "../components/Umpire";


function UserPage() {
  const [activeTab, setActiveTab] = useState("Teams");

  const renderComponent = () => {
    switch (activeTab) {
      case "Teams":
        return <AdminTeams />;
       case "Matches":
         return <AdminMatches/>;
      case "Players":
        return <AdminPlayers />;
      case "Leaderboard":
        return <Leaderboard />;
      case "Umpires":
        return <Umpire/>
      default:
        return <AdminTeams />;
    }
  };

  return (
    <div>
      <AdminNavbar setActiveTab={setActiveTab} activeTab={activeTab} />
      <div className="main-content">{renderComponent()}</div>
    </div>
  );
}

export default UserPage;