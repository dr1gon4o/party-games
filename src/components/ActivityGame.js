import { useState } from "react";
import { Link } from "react-router-dom";

export default function ActivityGame() {
  const [teams, setTeams] = useState([]);
  const [currentTeam, setCurrentTeam] = useState("");

  const createTeams = (count) => {
    const newTeams = [];
    for (let i = 1; i <= count; i++) {
      newTeams.push(`Team ${i}`);
    }
    setTeams(newTeams);
    setCurrentTeam("");
  };

  const pickRandomTeam = () => {
    if (teams.length === 0) return;
    const random = teams[Math.floor(Math.random() * teams.length)];
    setCurrentTeam(random);
  };

  return (
    <div>
      <h1>🎯 Activity Game</h1>
      <Link to="/" className="game-btn">← Back to Games</Link>

      <div className="game-buttons">
        <button onClick={() => createTeams(3)}>3 Teams</button>
        <button onClick={() => createTeams(4)}>4 Teams</button>
        <button onClick={pickRandomTeam}>🎲 Random Team</button>
      </div>

      {teams.length > 0 && (
        <div className="question-card">
          <h2>Teams Playing</h2>
          {teams.map((team, i) => (
            <p key={i} style={{ fontSize: "1.8rem" }}>{team}</p>
          ))}
        </div>
      )}

      {currentTeam && (
        <div className="question-card">
          <h2>🔥 This Team Plays</h2>
          <p style={{ fontSize: "3rem", fontWeight: "bold", color: "#ffeb3b" }}>
            {currentTeam}
          </p>
        </div>
      )}
    </div>
  );
}
