import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../Components/Header";
import Chatbot from "../Pages/Chatbot";
import Footer from "../Components/Footer";
import "./Landing.css";

export default function LandingPage() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  const carouselSlides = [
    {
      image: "https://i.ibb.co/N6RwzXXJ/education.jpg",
      title: "Transform Lives Through Education",
      description: "Every child deserves access to quality education and learning resources"
    },
    {
      image: "https://i.ibb.co/nMWW7pxD/food2.jpg",
      title: "Fighting Hunger Together",
      description: "Providing nutritious meals to families who need it most"
    },
    {
      image: "https://i.ibb.co/twj1SqzF/woomenpowering.jpg",
      title: "Empowering Women & Communities",
      description: "Skills training and resources for sustainable livelihoods"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [carouselSlides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length);
  };

  return (
    <>
      <Header />

      <div className="landing-wrapper">
        {/* CAROUSEL HERO */}
        <section className="carousel-section">
          <div className="carousel-container">
            {carouselSlides.map((slide, index) => (
              <div
                key={index}
                className={`carousel-slide ${index === currentSlide ? "active" : ""}`}
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <div className="carousel-overlay"></div>
                <div className="carousel-content">
                  <h1>{slide.title}</h1>
                  <p>{slide.description}</p>
                  <button className="carousel-btn" onClick={() => navigate("/register")}>
                    MAKE A DIFFERENCE
                  </button>
                </div>
              </div>
            ))}

            <button className="carousel-prev" onClick={prevSlide} aria-label="Previous slide">‹</button>
            <button className="carousel-next" onClick={nextSlide} aria-label="Next slide">›</button>

            <div className="carousel-dots">
              {carouselSlides.map((_, index) => (
                <span
                  key={index}
                  className={`dot ${index === currentSlide ? "active-dot" : ""}`}
                  onClick={() => goToSlide(index)}
                  role="button"
                  aria-label={`Go to slide ${index + 1}`}
                ></span>
              ))}
            </div>
          </div>
        </section>

        {/* STATISTICS BANNER */}
        <section className="stats-banner">
          <div className="stats-container">
            <div className="stat-item">
              <div className="stat-number">15,000+</div>
              <div className="stat-label">Lives Touched</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">120,000+</div>
              <div className="stat-label">Meals Served</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">1,200+</div>
              <div className="stat-label">Students Educated</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">25+</div>
              <div className="stat-label">Communities</div>
            </div>
          </div>
        </section>

        {/* ABOUT US */}
        <section className="about-section">
          <div className="about-container">
            <div className="about-text">
              <h2>Who We Are</h2>
              <p>
                We are a community-driven non-profit organization dedicated to
                creating lasting change in the lives of underprivileged
                communities. Since our inception, we've been working tirelessly
                to address critical issues like education inequality, food
                insecurity, healthcare access, and women's empowerment.
              </p>
              <p>
                Our approach is holistic and sustainable. We don't just provide
                immediate relief; we build systems and empower individuals to
                create their own pathways to prosperity. Every program we run is
                designed with community input and tailored to meet real needs.
              </p>
              <button className="learn-more-btn" onClick={() => navigate("/about")}>
                Learn More About Us
              </button>
            </div>
            <div className="about-image-container">
              <img
                src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600"
                alt="Community support"
                className="about-image"
              />
            </div>
          </div>
        </section>

        {/* MISSION & VISION */}
        <section className="mission-section">
          <h2 className="section-title-center">Our Foundation</h2>
          <div className="mission-grid">
            <div className="mission-card">
              <div className="mission-icon">🎯</div>
              <h3>Our Mission</h3>
              <p>
                To empower underserved communities through education, healthcare,
                and sustainable livelihood programs, fostering dignity and
                self-reliance for every individual we serve.
              </p>
            </div>
            <div className="mission-card">
              <div className="mission-icon">👁️</div>
              <h3>Our Vision</h3>
              <p>
                A world where every person has equal opportunities to thrive,
                where poverty doesn't limit potential, and where communities are
                empowered to shape their own futures.
              </p>
            </div>
            <div className="mission-card">
              <div className="mission-icon">💎</div>
              <h3>Our Values</h3>
              <p>
                Compassion, transparency, community partnership, sustainability,
                and unwavering commitment to human dignity guide everything we do.
              </p>
            </div>
          </div>
        </section>

        {/* PROGRAMS */}
        <section className="programs-section">
          <h2>Our Programs</h2>
          <p className="programs-subtitle">
            Comprehensive initiatives designed to create lasting impact
          </p>

          <div className="programs-grid">
            <div className="program-card">
              <div className="program-icon">📚</div>
              <h3>Education Initiatives</h3>
              <p className="program-description">
                Empowering the next generation through access to quality education and resources.
              </p>
              <ul>
                <li>School supplies and uniform distribution</li>
                <li>Scholarship programs for deserving students</li>
                <li>After-school tutoring and mentorship</li>
                <li>Digital literacy workshops</li>
                <li>Library and learning center access</li>
              </ul>
              <div className="program-stats">
                <span>1,200+ students enrolled</span>
              </div>
            </div>

            <div className="program-card">
              <div className="program-icon">🍲</div>
              <h3>Nutrition Programs</h3>
              <p className="program-description">
                Fighting hunger and malnutrition through comprehensive food support initiatives.
              </p>
              <ul>
                <li>Daily community meal services</li>
                <li>Monthly ration kit distribution</li>
                <li>Child nutrition programs</li>
                <li>Emergency food relief</li>
                <li>Nutrition awareness campaigns</li>
              </ul>
              <div className="program-stats">
                <span>10,000+ meals served monthly</span>
              </div>
            </div>

            <div className="program-card">
              <div className="program-icon">👩‍💼</div>
              <h3>Women Empowerment</h3>
              <p className="program-description">
                Building economic independence and confidence through skill development.
              </p>
              <ul>
                <li>Vocational skills training</li>
                <li>Microenterprise development</li>
                <li>Financial literacy workshops</li>
                <li>Legal aid and counseling</li>
                <li>Self-help group formation</li>
              </ul>
              <div className="program-stats">
                <span>500+ women trained</span>
              </div>
            </div>

            <div className="program-card">
              <div className="program-icon">🏥</div>
              <h3>Healthcare Services</h3>
              <p className="program-description">
                Ensuring access to quality healthcare for vulnerable communities.
              </p>
              <ul>
                <li>Free medical health camps</li>
                <li>Essential medicines distribution</li>
                <li>Health awareness programs</li>
                <li>Maternal and child health care</li>
                <li>Preventive care initiatives</li>
              </ul>
              <div className="program-stats">
                <span>150+ medical camps conducted</span>
              </div>
            </div>
          </div>
        </section>

        {/* HOW YOU CAN HELP */}
        <section className="help-section">
          <h2>How You Can Help</h2>
          <div className="help-grid">
            <div className="help-card">
              <div className="help-icon">🤝</div>
              <h3>Volunteer</h3>
              <p>Join our team of dedicated volunteers and make a direct impact in your community.</p>
              <button className="help-btn" onClick={() => navigate("/register")}>
                Start Volunteering
              </button>
            </div>
            <div className="help-card">
              <div className="help-icon">💰</div>
              <h3>Donate</h3>
              <p>Your financial support helps us expand our reach and serve more people in need.</p>
              <button className="help-btn" onClick={() => navigate("/login")}>
                Make a Donation
              </button>
            </div>
            <div className="help-card">
              <div className="help-icon">📢</div>
              <h3>Spread the Word</h3>
              <p>Share our mission with your network and help us reach more people who need support.</p>
              <button className="help-btn">
                Share Our Mission
              </button>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="testimonials-section">
          <h2>Stories of Hope</h2>
          <p className="testimonials-subtitle">Real stories from the people whose lives we've touched</p>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-quote">"</div>
              <p>
                Thanks to the scholarship program, my daughter is now pursuing
                her engineering degree. This organization gave us hope when we
                had none.
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">RK</div>
                <div className="author-info">
                  <strong>Rajesh Kumar</strong>
                  <span>Parent, Delhi</span>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-quote">"</div>
              <p>
                The tailoring training changed my life. I now run my own small
                business and support my family independently.
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">MD</div>
                <div className="author-info">
                  <strong>Meena Devi</strong>
                  <span>Program Beneficiary</span>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-quote">"</div>
              <p>
                The free health camp detected my mother's condition early. The
                timely intervention saved her life. We are forever grateful.
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">AS</div>
                <div className="author-info">
                  <strong>Amit Sharma</strong>
                  <span>Community Member</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="cta-section">
          <div className="cta-content">
            <h2>Be the Change You Want to See</h2>
            <p>
              Your support can transform lives. Join us in our mission to create
              a more equitable and compassionate world.
            </p>
            <div className="cta-buttons">
              <button className="cta-primary" onClick={() => navigate("/register")}>
                Volunteer With Us
              </button>
              <button className="cta-secondary" onClick={() => navigate("/register")}>
                Make a Donation
              </button>
            </div>
          </div>
        </section>
      </div>

      <Chatbot />
      <Footer />
    </>
  );
}
