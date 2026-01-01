import { useState } from "react";
import { karaokeSongs } from "../data/karaokeSongs";
import { Link } from "react-router-dom";

export default function Karaoke() {
  const [song, setSong] = useState("");

  const pickRandom = (category) => {
    const list = karaokeSongs[category];
    const random = list[Math.floor(Math.random() * list.length)];
    setSong(random);
  };

  return (
    <div>
      <h1>🎤 Karaoke</h1>
      <Link to="/" className="game-btn">← Back to Games</Link>


      <div className="game-buttons">
        <button onClick={() => pickRandom("mas5ara")}>😂 Mas5ara</button>
        <button onClick={() => pickRandom("duet")}>👫 Duet</button>
        <button onClick={() => pickRandom("easy")}>😊 Easy</button>
        <button onClick={() => pickRandom("random")}>🎲 Random</button>
        <button onClick={() => pickRandom("bluesRock")}>🎸 Blues / Rock</button>
      </div>

      {song && (
        <div className="question-card">
          <h2>🎵 Sing this:</h2>
          <p style={{ fontSize: "2rem", fontWeight: "bold" }}>{song}</p>
        </div>
      )}
    </div>
  );
}
