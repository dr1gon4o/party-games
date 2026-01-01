import React from "react";
import { Link } from "react-router-dom";

const MainMenu = () => {
  return (
    <div>
      <h1>🎉 New Year Party Games 🎉</h1>

      <div className="game-buttons">
        <Link to="/quiz" className="game-btn">📝 Quiz Game</Link>
        <Link to="/activity" className="game-btn">🎯 Activity Game</Link>
        <Link to="/chopstick" className="game-btn">🥢 Chopstick Racer</Link>
        <Link to="/karaoke" className="game-btn">🎤 Karaoke</Link>
        <Link to="/awards" className="game-btn">🏆 Show Awards</Link>
      </div>
    </div>
  );
};

export default MainMenu;
