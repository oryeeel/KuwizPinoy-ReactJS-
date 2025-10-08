import React from "react";
import "./Home.css";
import { Link } from "react-router-dom"; // for better routing

export default function Home() {
  return (
    <div className="home-container">
      <div className="hero">
        <h1>
          Welcome to <span className="highlight">KuwizPinoy!</span>
        </h1>
        <p className="intro">
          Your ultimate destination to test and expand your knowledge about{" "}
          <strong>Filipino history, culture, and heritage.</strong> Engage with fun and
          challenging quizzes that celebrate the rich and diverse stories of the Philippines.
        </p>
        <Link to="/quiz" className="start-quiz-button">
          Start a Quiz
        </Link>
      </div>

      <section className="how-to-play">
        <h2>How to Play</h2>
        <ol>
          <li>Choose a quiz topic that interests you.</li>
          <li>Answer each question carefully and thoughtfully.</li>
          <li>Submit your answers and view your score instantly.</li>
          <li>Review explanations to deepen your knowledge.</li>
          <li>Try new quizzes to become a true KuwizPinoy master!</li>
        </ol>
      </section>
    </div>
  );
}
