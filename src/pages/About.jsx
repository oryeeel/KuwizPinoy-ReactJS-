import React from "react";
import "./About.css";

export default function AboutUs() {
  return (
    <div className="about-container">
      <h2>About Us</h2>
      <p>
        We are passionate about making learning fun and accessible for everyone through engaging quizzes and a user-friendly platform.
      </p>

      <section className="our-goal">
        <h3>🎯 Our Goal</h3>
        <p>
          Our main goal is to help users, especially students and lifelong learners, deepen their understanding of Filipino history, culture, and identity. We believe learning should be enjoyable, challenging, and rewarding.
        </p>
      </section>

      <section className="what-makes-us-different">
        <h3>🌟 What Makes Us Different</h3>
        <ul>
          <li> Culturally rich and well-researched quiz topics.</li>
          <li> A clean, responsive, and easy-to-use interface.</li>
          <li> Instant feedback and scoring to promote reflection and improvement.</li>
          <li> Continuous content updates to keep quizzes fresh and relevant.</li>
        </ul>
      </section>

      <section className="future-plans">
        <h3>🚀 Future Plans</h3>
        <p>
          We plan to introduce new quiz formats, leaderboards, and mobile support. We're also working on adding more categories including Filipino literature, geography, arts, and contemporary issues.
        </p>
      </section>

      <section className="community">
        <h3>🤝 Join the KuwizPinoy Community</h3>
        <p>
          We welcome feedback and suggestions! KuwizPinoy is built for the community and by the community. If you have ideas for quiz topics or improvements, we’d love to hear from you.
        </p>
      </section>
    </div>
  );
}
