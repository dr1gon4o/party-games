import React, { useState } from "react";

const QuestionCard = ({ number, question, answer, category }) => {
  const [open, setOpen] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <>
      {/* ONLY NUMBER SHOWN */}
      <div
        className={`question-number ${category}-card`}
        onClick={() => setOpen(true)}
      >
        Q{number}
      </div>

      {open && (
        <div className="modal">
          <div className="modal-content">
            <h2>{category.toUpperCase()} – Question {number}</h2>

            <p>{question}</p>

            {showAnswer && <p className="answer">{answer}</p>}

            <button onClick={() => setShowAnswer(!showAnswer)}>
              {showAnswer ? "Hide Answer" : "Show Answer"}
            </button>

            <button onClick={() => { setOpen(false); setShowAnswer(false); }}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default QuestionCard;
