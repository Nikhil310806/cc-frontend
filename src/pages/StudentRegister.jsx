import React, { useState } from "react";
import axios from "axios";

import { Link, useNavigate } from "react-router-dom";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "BACKEND_URL";

function StudentRegister() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    studentId: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const register = async () => {
    try {
      await axios.post(`${BACKEND_URL}/register`, form);

      alert("Registered Successfully !!");
      
      navigate("/login");
    } catch (err) {
      alert("Registration Failed ❌");
      console.log(err);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>🎓 Student Register</h2>
        <p style={styles.subtitle}>Create a student account</p>

        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="studentId"
          placeholder="Student ID"
          onChange={handleChange}
          style={styles.input}
        />

        <button onClick={register} style={styles.button}>
          Register
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "24px",
    backgroundColor: "#f3f6fb",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  card: {
    width: "100%",
    maxWidth: "400px",
    backgroundColor: "#ffffff",
    padding: "32px",
    borderRadius: "14px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 10px 25px rgba(15, 23, 42, 0.06)",
    textAlign: "center",
  },
  title: {
    margin: "0 0 6px",
    fontSize: "24px",
    color: "#0f172a",
  },
  subtitle: {
    margin: "0 0 22px",
    fontSize: "14px",
    color: "#64748b",
  },
  input: {
    display: "block",
    width: "100%",
    boxSizing: "border-box",
    margin: "0 0 12px",
    padding: "11px 12px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
  },
  button: {
    width: "100%",
    padding: "11px 20px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#16a34a",
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
  },
};

export default StudentRegister;
