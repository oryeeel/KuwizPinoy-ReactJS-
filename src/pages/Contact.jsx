import React, { useState } from "react";
import "./Contact.css";

export default function ContactUs() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="contact-container">
      <h2>Contact Us</h2>
      <p>
        We'd love to hear from you! Whether you have feedback, suggestions, or
        just want to say hi — feel free to reach out.
      </p>

      <div className="contact-details">
        <div className="contact-info">
          <h3>📍 Our Office</h3>
          <p>Villanueva, Misamis Oriental, Philippines</p>

          <h3>📧 Email</h3>
          <p>support@kuwizpinoy.ph</p>

          <h3>📞 Phone</h3>
          <p>+63 912 345 6789</p>

          <div className="social-media">
        <h3>🔗 Follow Us</h3>
        <p>
          Stay connected on social media for updates and new quizzes!
        </p>
        <ul>
          <li>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              Facebook
            </a>
          </li>
          <li>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">
              Twitter
            </a>
          </li>
          <li>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              Instagram
            </a>
          </li>
        </ul>
      </div>
        </div>

        <div className="form-section">
          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <input type="text" placeholder="Your Name" aria-label="Name" />
            <input type="email" placeholder="Your Email" aria-label="Email" />
            <textarea
              placeholder="Your Message"
              rows="5"
              aria-label="Message"
            ></textarea>
            <button type="submit">Send</button>
          </form>

          {/* This is now placed right below the form, still in the right section */}
          {submitted && (
            <p style={{ color: "green", marginTop: "10px" }}>
              Thank you! We'll respond soon.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
