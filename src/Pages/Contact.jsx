import React, { useState } from "react";
import Header from "../Components/Header";
import Chatbot from "../Pages/Chatbot";
import "../Pages/Contact.css";
import API_BASE_URL from "../config";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch(`${API_BASE_URL}/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    if (res.ok) {
      setSuccess("✔️ Thank you! Your message has been sent.");
      setForm({ name: "", email: "", message: "" });

      setTimeout(() => {
        setSuccess("");
      }, 2000);
    }
  };

  return (
    <>
      <Header />

      {/* ❤️ IMPORTANT: Wrap entire page in this */}
      <div className="contact-wrapper">

        <section className="contact-cover"></section>

        <h1 className="contact-heading">Contact Us</h1>

        <div className="contact-form">

          {success && <p className="success-msg">{success}</p>}

          <form onSubmit={handleSubmit}>
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <label>Message:</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit">Send</button>
          </form>
        </div>

        <div className="contact-info">
          <p>Email: fooddonate@gmail.com</p>
          <p>Phone: 555-555-5555</p>
          <p>Address: Itvedant, Dadar, Mumbai</p>
        </div>

        <div className="faq-container">
          <h2>Help & FAQs</h2>

          <details>
            <summary>How to donate?</summary>
            <p>Go to Donate page → Fill details → Submit</p>
          </details>

          <details>
            <summary>How is my donation used?</summary>
            <p>Your support helps with our NGO activities and services.</p>
          </details>

          <details>
            <summary>Can I give expired items?</summary>
            <p>No, we do not accept expired or near-expiry items.</p>
          </details>
        </div>

        <Chatbot />

      </div>
    </>
  );
}
