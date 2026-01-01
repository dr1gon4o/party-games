import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainMenu from "./components/MainMenu";
import CategoryPage from "./components/CategoryPage";
import Leaderboard from "./components/Leaderboard";
import RightPanel from "./components/RightPanel";
import { questions } from "./data/questions";
import ActivityGame from "./components/ActivityGame";
import ChopstickGame from "./components/ChopstickGame";
import Karaoke from "./components/Karaoke";
import Awards from "./components/Awards";
import { Link } from "react-router-dom";
import "./App.css";

function App() {
  const [players, setPlayers] = useState(
    Array.from({ length: 12 }, () => ({ name: "", points: 0 }))
  );

  return (
    <Router>
      <div className="app-container">
        <Leaderboard players={players} setPlayers={setPlayers} />

        <div className="main-content">
          <Routes>
            <Route path="/" element={<MainMenu />} />
            <Route path="/quiz" element={<QuizMenu />} />
            <Route
              path="/quiz/:category"
              element={<CategoryPage questions={questions} />}
            />
            <Route path="/activity" element={<ActivityGame />} />
            <Route path="/chopstick" element={<ChopstickGame />} />
            <Route path="/karaoke" element={<Karaoke />} />
            <Route path="/awards" element={<Awards />} />
          </Routes>
        </div>

        
        <RightPanel players={players} questions={questions} />
      </div>
    </Router>
  );
}


function QuizMenu() {
  const categories = ["white", "yellow", "green", "blue", "red", "black"];

  return (
    <div>
      <h1>Quiz Categories</h1>
      <Link to="/" className="game-btn">← Back to Games</Link>

      <div className="category-buttons">
        {categories.map(cat => (
          <Link
            key={cat}
            to={`/quiz/${cat}`}
            className={`category-btn ${cat}-card`}
          >
            {cat.toUpperCase()}
          </Link>
        ))}
      </div>
    </div>
  );
}


export default App;
