import React from "react";
import QuestionCard from "./QuestionCard";
import { Link } from "react-router-dom";

const CategoryPage = ({ questions }) => {
  const category = window.location.pathname.split("/")[2];
  const list = questions[category];

  return (
    <div>
      <h1>{category.toUpperCase()} Category</h1>

      <Link to="/quiz" className="game-btn">← Back to Categories</Link>
      <Link to="/" className="game-btn">← Back to Games</Link>

      <div className="question-grid">
        {list.map((q, i) => (
          <QuestionCard
            key={i}
            number={i + 1}
            question={q.q}
            answer={q.a}
            category={category}
          />
        ))}
      </div>
    </div>
  );
};

export default CategoryPage;
