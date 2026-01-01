import { useState } from "react";
import { awards } from "../data/awards";
import { Link } from "react-router-dom";

export default function Awards() {
  const [selected, setSelected] = useState("");

  return (
    <div>
      <h1>🏆 Award List</h1>
      <Link to="/" className="game-btn">← Back to Games</Link>

      <div className="game-buttons">
        {Object.keys(awards).map((num) => (
          <button key={num} onClick={() => setSelected(awards[num])}>
            {num}
          </button>
        ))}
      </div>

      {selected && (
        <div className="question-card">
          <h2>Award:</h2>
          <p style={{ fontSize: "2.5rem", fontWeight: "bold", color: "#ffeb3b" }}>
            {selected}
          </p>
        </div>
      )}
    </div>
  );
}
