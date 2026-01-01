import React, { useState, useEffect } from "react";

const RightPanel = ({ players, questions }) => {
  const [result, setResult] = useState("");
  const [show, setShow] = useState(false);

  // Timer state
  const [time, setTime] = useState(30); // initial timer
  const [inputTime, setInputTime] = useState(30); // adjustable input
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let timer;
    if (isRunning && time > 0) {
      timer = setInterval(() => setTime((t) => t - 1), 1000);
    } else if (time === 0) {
      setIsRunning(false);
    }
    return () => clearInterval(timer);
  }, [isRunning, time]);

  const randomPlayer = () => {
    const validPlayers = players.filter((p) => p.name.trim() !== "");
    if (validPlayers.length === 0) {
      setResult("No players yet!");
    } else {
      const pick = validPlayers[Math.floor(Math.random() * validPlayers.length)];
      setResult(`🎉 ${pick.name}`);
    }
    setShow(true);
  };

  const randomQuestion = () => {
    const path = window.location.pathname.split("/");
    const category = path[2];
    if (!category || !questions[category]) {
      setResult("Open a category first!");
      setShow(true);
      return;
    }

    const list = questions[category];
    const index = Math.floor(Math.random() * list.length);
    setResult(`❓ Question ${index + 1}`);
    setShow(true);
  };

  const resetTimer = () => {
    setTime(inputTime);
    setIsRunning(false);
  };

  const setCustomTime = () => {
    setTime(inputTime);
    setIsRunning(false);
  };

  return (
    <div className="right-panel">
  <h3>🎲 Random</h3>

  <button onClick={randomPlayer}>Random Player</button>
  <button onClick={randomQuestion}>Random Question</button>

  {/* Show result above timer */}
  {show && (
    <div className="random-result">
      {result}
      <div>
        <button onClick={() => setShow(false)}>Close</button>
      </div>
    </div>
  )}

  {/* Timer always under results */}
  <div className="timer">
    <h4>⏱ Timer</h4>
    <p style={{ fontSize: "2rem", fontWeight: "bold", color: time <= 5 ? "red" : "#fff" }}>
      {time}s
    </p>

    <div className="timer-buttons">
      <button onClick={() => setIsRunning(true)}>Start</button>
      <button onClick={() => setIsRunning(false)}>Pause</button>
      <button onClick={resetTimer}>Reset</button>
    </div>

    <div className="timer-settings">
      <input
        type="number"
        min="5"
        max="600"
        value={inputTime}
        onChange={(e) => setInputTime(Number(e.target.value))}
        placeholder="Seconds"
      />
      <button onClick={setCustomTime}>Set Timer</button>
    </div>
  </div>
</div>

  );
};

export default RightPanel;
