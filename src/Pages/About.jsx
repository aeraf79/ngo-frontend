import React from "react";
import "./about.css";
import Header from "../Components/Header";
import API_BASE_URL from "../config";


export default function About() {
  return (
    <>
    <Header />
    <div className="about-wrapper">

      {/* HERO SECTION */}
      <section className="about-hero">
        <h1 className="about-title">About <span>FoodDonate</span></h1>
        <p className="about-sub">
          Together, we reduce food waste and feed those in need.
        </p>
      </section>

      {/* OUR MISSION */}
      <section className="about-section">
        <h2 className="section-title">Our Mission</h2>
        <p className="section-text">
          FoodDonate is dedicated to connecting food donors with NGOs, shelters, 
          and individuals who need help. We aim to reduce food waste across India 
          and ensure surplus food reaches hungry people instead of landfills.
        </p>
      </section>

      {/* OUR VISION */}
      <section className="about-section">
        <h2 className="section-title">Our Vision</h2>
        <p className="section-text">
          We envision a nation where no food goes to waste. Every small act of 
          kindness — every meal donated — brings us closer to a hunger-free India.
        </p>
      </section>

      {/* STATS */}
      <section className="stats-section">
        <div className="stat-card">
          <h3>5000+</h3>
          <p>Meals Donated</p>
        </div>
        <div className="stat-card">
          <h3>120+</h3>
          <p>Active Donors</p>
        </div>
        <div className="stat-card">
          <h3>60+</h3>
          <p>Partner NGOs</p>
        </div>
      </section>

     
    <section className="map-section">
  <h2 className="section-title">Our Location</h2>

  <iframe
    title="map"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3774.5178395326123!2d72.84098157520542!3d19.022058282160428!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6263d3f9f9d%3A0xa1efa18d5b492b6b!2sItvedant%20Education%20Pvt%20Ltd%20-%20Dadar%20East%20(Mumbai)!5e0!3m2!1sen!2sin!4v1731650412345!5m2!1sen!2sin"
    allowFullScreen=""
    loading="lazy"
    className="map-frame"
  ></iframe>
</section>




      {/* TEAM */}
      <section className="about-section">
        <h2 className="section-title">Our Team</h2>
        <p className="section-text">
          A passionate group of volunteers, students, developers, and social 
          workers working together to fight hunger and food waste.
        </p>
      </section>

    </div>
    </>
  );
}
