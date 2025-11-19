import React from "react";
import "../styles/questions.css";

function QuestionCard({ question }) {
  return (
    <div className="question-card">
      <p>{question}</p>
      <div className="options">
        <button>Yes</button>
        <button>No</button>
      </div>
    </div>
  );
}

export default QuestionCard;
