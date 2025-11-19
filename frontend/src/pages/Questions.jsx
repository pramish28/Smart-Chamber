import React, { useState, useEffect } from "react";
import "../styles/questions.css";
import QuestionCard from "../components/QuestionCard";

function Questions() {
  const [questions, setQuestions] = useState([
    {
      id: 1,
      question: "What is your favorite programming language?",
    },
    {
      id: 2,
      question: "Do you prefer frontend or backend development?",
    },
    {
      id: 3,
      question: "Have you used MERN stack before?",
    },
  ]);

  return (
    <div className="questions-container">
      <h2>Questions</h2>
      <div className="questions-grid">
        {questions.map((q) => (
          <QuestionCard key={q.id} question={q.question} />
        ))}
      </div>
    </div>
  );
}

export default Questions;
