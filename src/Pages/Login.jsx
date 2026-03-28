import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./auth.css";
import API_BASE_URL from "../config";

const Login = () => {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [validationErrors, setValidationErrors] = useState({});

  // Validation functions
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return "Email is required";
    if (!emailRegex.test(email)) return "Please enter a valid email address";
    return "";
  };

  const validatePassword = (password) => {
    if (!password) return "Password is required";
    if (password.length < 6) return "Password must be at least 6 characters";
    return "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginData({ ...loginData, [name]: value });
    setError("");

    // Real-time validation
    const errors = { ...validationErrors };
    
    if (name === "email") {
      errors.email = validateEmail(value);
    } else if (name === "password") {
      errors.password = validatePassword(value);
    }

    setValidationErrors(errors);
  };

  const validateForm = () => {
    const errors = {
      email: validateEmail(loginData.email),
      password: validatePassword(loginData.password),
    };

    setValidationErrors(errors);
    return !Object.values(errors).some(error => error !== "");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!validateForm()) {
      setError("Please fix the errors before submitting");
      return;
    }

    setLoading(true);
    setError("");

    try {
      console.log("Attempting login with:", loginData.email);

      const response = await axios.post(
        `${API_BASE_URL}/donor/login`,
        loginData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const user = response.data;
      console.log("Login successful. User data:", user);

      if (!user || !user.id) {
        throw new Error("Invalid response from server");
      }

      // Save user data to localStorage
      localStorage.setItem("userId", user.id);
      localStorage.setItem("userRole", user.role || "DONOR");
      localStorage.setItem("userName", user.name);
      localStorage.setItem("userEmail", user.email);
      localStorage.setItem("user", JSON.stringify(user));

      if ((user.role || "").toUpperCase() === "ADMIN") {
        localStorage.setItem("adminName", user.name);
      }

      alert(`Welcome back, ${user.name}!`);

      const role = (user.role || "DONOR").toUpperCase();
      
      if (role === "ADMIN") {
        navigate("/adminhome");
      } else if (role === "DONOR" || role === "USER") {
        navigate("/donorhome");
      } else {
        console.warn("Unknown role:", role);
        navigate("/");
      }

    } catch (error) {
      console.error("Login error:", error);

      if (error.response) {
        const errorMsg = error.response.data.error || 
                        error.response.data.message ||
                        "Login failed";
        
        if (error.response.status === 404) {
          setError("Email not found! Please register first.");
          alert("Email not found! Please register first.");
        } else if (error.response.status === 401) {
          setError("Incorrect password!");
          alert("Incorrect password!");
        } else {
          setError(errorMsg);
          alert(errorMsg);
        }
      } else if (error.request) {
        setError("Cannot connect to server. Please check backend.");
        alert("Cannot connect to backend server!");
      } else {
        setError("An unexpected error occurred");
        alert("Unexpected error: " + error.message);
      }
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
              <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
            </svg>
          </div>
          <h2>Welcome Back</h2>
          <p className="auth-subtitle">Continue your journey of giving</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>
              <svg viewBox="0 0 24 24" className="label-icon">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={loginData.email}
              onChange={handleChange}
              className={validationErrors.email ? "error" : ""}
              required
            />
            {validationErrors.email && (
              <span className="validation-error">{validationErrors.email}</span>
            )}
          </div>

          <div className="input-group">
            <label>
              <svg viewBox="0 0 24 24" className="label-icon">
                <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
              </svg>
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={loginData.password}
              onChange={handleChange}
              className={validationErrors.password ? "error" : ""}
              required
            />
            {validationErrors.password && (
              <span className="validation-error">{validationErrors.password}</span>
            )}
          </div>

          <button 
            className="btn-primary" 
            type="submit" 
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner"></span>
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </button>
        </form>

        <p className="switch-text">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;