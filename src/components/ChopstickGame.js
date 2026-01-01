import { useState } from "react";
import { Link } from "react-router-dom";

export default function ChopstickGame() {
  const [players, setPlayers] = useState([]);
  const [currentPlayer, setCurrentPlayer] = useState("");

  const createPlayers = (count) => {
    const newPlayers = [];
    for (let i = 1; i <= count; i++) {
      newPlayers.push(`Player ${i}`);
    }
    setPlayers(newPlayers);
    setCurrentPlayer("");
  };

  const pickRandomPlayer = () => {
    if (players.length === 0) return;
    const random = players[Math.floor(Math.random() * players.length)];
    setCurrentPlayer(random);
  };

  return (
    <div>
      <h1>🥢 Chopstick Racer</h1>
      <Link to="/" className="game-btn">← Back to Games</Link>


      <div className="game-buttons">
        <button onClick={() => createPlayers(2)}>2 Players</button>
        <button onClick={() => createPlayers(3)}>3 Players</button>
        <button onClick={() => createPlayers(4)}>4 Players</button>
        <button onClick={pickRandomPlayer}>🎲 Random Player</button>
      </div>

      {players.length > 0 && (
        <div className="question-card">
          <h2>Players</h2>
          {players.map((p, i) => (
            <p key={i} style={{ fontSize: "1.8rem" }}>{p}</p>
          ))}
        </div>
      )}

      {currentPlayer && (
        <div className="question-card">
          <h2>🏁 Next Racer</h2>
          <p style={{ fontSize: "3rem", fontWeight: "bold", color: "#ff5252" }}>
            {currentPlayer}
          </p>
        </div>
      )}
    </div>
  );
}
