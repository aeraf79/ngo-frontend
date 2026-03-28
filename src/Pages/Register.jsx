import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./auth.css";
import API_BASE_URL from "../config";

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    password: "",
    role: "DONOR",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [validationErrors, setValidationErrors] = useState({});

  const states = [
    "Maharashtra",
    "Gujarat",
    "Rajasthan",
    "Karnataka",
    "Tamil Nadu",
    "Delhi",
    "Uttar Pradesh",
  ];

  const cities = {
    Maharashtra: ["Mumbai", "Pune", "Nagpur", "Nashik"],
    Gujarat: ["Ahmedabad", "Surat", "Vadodara", "Rajkot"],
    Rajasthan: ["Jaipur", "Udaipur", "Jodhpur"],
    Karnataka: ["Bengaluru", "Mysuru", "Mangalore"],
    "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai"],
    Delhi: ["New Delhi", "Dwarka", "Rohini"],
    "Uttar Pradesh": ["Lucknow", "Kanpur", "Noida"],
  };

  // Validation functions
  const validateName = (name) => {
    // Only allows letters and spaces
    const nameRegex = /^[a-zA-Z\s]+$/;
    if (!name.trim()) return "Name is required";
    if (!nameRegex.test(name)) return "Name can only contain letters and spaces";
    if (name.length < 2) return "Name must be at least 2 characters";
    return "";
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return "Email is required";
    if (!emailRegex.test(email)) return "Please enter a valid email address";
    return "";
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^[0-9]{10}$/;
    if (!phone) return "Phone number is required";
    if (!phoneRegex.test(phone)) return "Phone must be exactly 10 digits";
    return "";
  };

  const validatePassword = (password) => {
    if (!password) return "Password is required";
    if (password.length < 6) return "Password must be at least 6 characters";
    return "";
  };

  // Handle input changes with validation
  const handleChange = (e) => {
    const { name, value } = e.target;
    setError("");

    // Update form data
    if (name === "state") {
      setFormData({ ...formData, state: value, city: "" });
    } else {
      setFormData({ ...formData, [name]: value });
    }

    // Real-time validation
    const errors = { ...validationErrors };
    
    switch (name) {
      case "name":
        errors.name = validateName(value);
        break;
      case "email":
        errors.email = validateEmail(value);
        break;
      case "phone":
        errors.phone = validatePhone(value);
        break;
      case "password":
        errors.password = validatePassword(value);
        break;
      default:
        break;
    }

    setValidationErrors(errors);
  };

  // Validate all fields before submit
  const validateForm = () => {
    const errors = {
      name: validateName(formData.name),
      email: validateEmail(formData.email),
      phone: validatePhone(formData.phone),
      password: validatePassword(formData.password),
    };

    setValidationErrors(errors);
    
    // Return true if no errors
    return !Object.values(errors).some(error => error !== "");
  };

  // Handle form submit
  const submitHandler = async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!validateForm()) {
      setError("Please fix the errors before submitting");
      return;
    }

    setLoading(true);
    setError("");

    try {
      console.log("Sending:", formData);

      const res = await axios.post(`${API_BASE_URL}/donor/register`, formData, {
        headers: { "Content-Type": "application/json" },
      });

      console.log("Response:", res.data);

      alert("Registration successful!");
      navigate("/login");
    } catch (err) {
      console.error(err);

      let msg = "Registration failed";

      if (err.response) {
        msg = err.response.data.error || err.response.data.message || msg;
      } else if (err.request) {
        msg = "Backend not reachable. Start server on port 8080.";
      }

      setError(msg);
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <div className="auth-header">
          <div className="auth-icon">
            <svg viewBox="0 0 24 24" className="icon">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          </div>
          <h2>Create Account</h2>
          <p className="auth-subtitle">Join us and start making a difference</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={submitHandler}>
          {/* Name + Email */}
          <div className="row">
            <div className="col">
              <label>Name</label>
              <input
                type="text"
                name="name"
                required
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                className={validationErrors.name ? "error" : ""}
              />
              {validationErrors.name && (
                <span className="validation-error">{validationErrors.name}</span>
              )}
            </div>

            <div className="col">
              <label>Email</label>
              <input
                type="email"
                name="email"
                required
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                className={validationErrors.email ? "error" : ""}
              />
              {validationErrors.email && (
                <span className="validation-error">{validationErrors.email}</span>
              )}
            </div>
          </div>

          {/* Password + Phone */}
          <div className="row">
            <div className="col">
              <label>Password</label>
              <input
                type="password"
                name="password"
                required
                minLength="6"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                className={validationErrors.password ? "error" : ""}
              />
              {validationErrors.password && (
                <span className="validation-error">{validationErrors.password}</span>
              )}
            </div>

            <div className="col">
              <label>Phone</label>
              <input
                type="tel"
                name="phone"
                required
                placeholder="Enter phone number"
                value={formData.phone}
                onChange={handleChange}
                className={validationErrors.phone ? "error" : ""}
              />
              {validationErrors.phone && (
                <span className="validation-error">{validationErrors.phone}</span>
              )}
            </div>
          </div>

          {/* Address */}
          <div className="input-group">
            <label>Address</label>
            <input
              type="text"
              name="address"
              required
              placeholder="Enter your address"
              value={formData.address}
              onChange={handleChange}
            />
          </div>

          {/* State + City */}
          <div className="row">
            <div className="col">
              <label>State</label>
              <select
                name="state"
                required
                value={formData.state}
                onChange={handleChange}
              >
                <option value="">Select State</option>
                {states.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="col">
              <label>City</label>
              <select
                name="city"
                required
                disabled={!formData.state}
                value={formData.city}
                onChange={handleChange}
              >
                <option value="">Select City</option>
                {formData.state &&
                  cities[formData.state].map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
              </select>
            </div>
          </div>

          <button className="btn-primary" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner"></span>
                Registering...
              </>
            ) : (
              "Register"
            )}
          </button>
        </form>

        <p className="switch-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}