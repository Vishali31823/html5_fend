import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import "./App.css";

function LoginPage() {
  const [activeTab, setActiveTab] = useState("email");
  const navigate = useNavigate();

  return (
    <div className="login-container">
      <h1 className="logo">🩺 MediCare Virtual</h1>
      <p className="subtitle">Sign in to access your healthcare portal</p>

      <div className="login-box">
        <div className="tabs">
          <button
            className={activeTab === "email" ? "active" : ""}
            onClick={() => setActiveTab("email")}
          >
            📧 Email
          </button>
          <button
            className={activeTab === "phone" ? "active" : ""}
            onClick={() => setActiveTab("phone")}
          >
            📞 Phone
          </button>
          <button
            className={activeTab === "google" ? "active" : ""}
            onClick={() => setActiveTab("google")}
          >
            🟢 Google
          </button>
        </div>

        {activeTab === "email" && (
          <div className="form-group">
            <input type="email" placeholder="Enter your email address" />
            <input type="password" placeholder="Enter your password" />
          </div>
        )}

        {activeTab === "phone" && (
          <div className="form-group">
            <input type="tel" placeholder="Enter your phone number" />
            <input type="password" placeholder="Enter your password" />
          </div>
        )}

        {activeTab === "google" && (
          <div className="form-group">
            <button className="google-btn">Continue with Google</button>
          </div>
        )}

        <button className="signin-btn" onClick={() => navigate("/portal")}>
          Sign In
        </button>
      </div>

      <p className="footer-text">
        Secure healthcare portal • End-to-end encrypted <br />
        <span>This is a demonstration system</span>
      </p>
    </div>
  );
}

function PortalSelection() {
  const navigate = useNavigate();

  return (
    <div className="portal-container">
      <h2>Virtual Healthcare at Your Fingertips</h2>
      <p className="portal-subtitle">
        Connect with healthcare professionals from the comfort of your home.
        Book appointments, receive consultations, and manage your health records
        seamlessly.
      </p>

      <div className="portal-cards">
        <div className="card">
          <div className="icon">👤</div>
          <h3>Patient Portal</h3>
          <p>Book appointments, access medical records, and receive consultations.</p>
          <button onClick={() => navigate("/dashboard")}>Enter as Patient</button>
        </div>

        <div className="card">
          <div className="icon">🩺</div>
          <h3>Doctor Dashboard</h3>
          <p>Conduct consultations, manage patient records, and provide e-prescriptions.</p>
          <button>Enter as Doctor</button>
        </div>

        <div className="card">
          <div className="icon">💊</div>
          <h3>Pharmacist Panel</h3>
          <p>Manage prescriptions, track orders, and provide medication information.</p>
          <button>Enter as Pharmacist</button>
        </div>
      </div>
    </div>
  );
}

function PatientDashboard() {
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <button className="back-btn">← Back</button>
        <h2>Patient Dashboard</h2>
        <div className="user-info">
          <span>John Smith</span>
          <div className="avatar">JS</div>
        </div>
      </header>

      <nav className="dashboard-nav">
        <a href="#">Overview</a>
        <a href="#">Appointments</a>
        <a href="#">Prescriptions</a>
        <a href="#">Lab Results</a>
      </nav>

      <div className="dashboard-content">
        <div className="card">
          <h3>Next Appointment</h3>
          <p>Dr. Sarah Johnson</p>
          <p>September 25, 2024 at 10:00 AM</p>
          <button>Join Virtual Consultation</button>
        </div>

        <div className="card">
          <h3>Active Prescriptions</h3>
          <p>2 medications</p>
          <p>Lisinopril, Metformin</p>
          <button>Manage Prescriptions</button>
        </div>

        <div className="card">
          <h3>Recent Lab Results</h3>
          <p>Blood work completed</p>
          <p>September 19, 2024</p>
          <button>View Results</button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/portal" element={<PortalSelection />} />
        <Route path="/dashboard" element={<PatientDashboard />} />
      </Routes>
    </Router>
  );
}

