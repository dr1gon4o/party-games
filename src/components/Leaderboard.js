import React, { useEffect } from "react";

const Leaderboard = ({ players, setPlayers }) => {
  /* ===== LOAD ===== */
  useEffect(() => {
    const saved = localStorage.getItem("leaderboard");
    if (saved) setPlayers(JSON.parse(saved));
  }, [setPlayers]);

  /* ===== SAVE ===== */
  useEffect(() => {
    localStorage.setItem("leaderboard", JSON.stringify(players));
  }, [players]);

  const updateName = (i, val) => {
    const p = [...players];
    p[i] = { ...p[i], name: val };
    setPlayers(p);
  };

  const updatePoints = (i, val) => {
    const p = [...players];
    p[i] = { ...p[i], points: Number(val) };
    setPlayers(p);
  };

  /* ===== MANUAL SORT ===== */
  const sortPlayers = () => {
    const sorted = [...players].sort((a, b) => b.points - a.points);
    setPlayers(sorted);
  };

  return (
    <div className="leaderboard">
      <h2>🏆 Leaderboard</h2>

      {players.map((p, i) => (
        <div className="player-row" key={i}>
          <input
            type="text"
            placeholder={`Player ${i + 1}`}
            value={p.name}
            onChange={(e) => updateName(i, e.target.value)}
          />
          <input
            type="number"
            value={p.points}
            onChange={(e) => updatePoints(i, e.target.value)}
          />
        </div>
      ))}

      {/* SORT BUTTON */}
      <button onClick={sortPlayers}>🔽 Sort Leaderboard</button>
    </div>
  );
};

export default Leaderboard;
