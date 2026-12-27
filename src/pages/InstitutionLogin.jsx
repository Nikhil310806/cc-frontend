import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "BACKEND_URL";

function InstitutionLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await axios.post(`${BACKEND_URL}/institution/login`, {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);

      navigate("/institution");
    } catch (err) {
      console.log(err);
      alert("Login failed !!");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>🏫 Institution Login</h2>
        <p style={styles.subtitle}>Sign in to manage certificates</p>

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button onClick={login} style={styles.button}>
          Login
        </button>

        <p style={styles.footerText}>
          Don’t have an account?{" "}
          <Link to="/institution-register" style={styles.link}>
            Register
          </Link>
        </p>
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
    maxWidth: "380px",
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
    backgroundColor: "#2563eb",
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
  },
  footerText: {
    marginTop: "16px",
    marginBottom: 0,
    fontSize: "14px",
    color: "#475569",
  },
  link: {
    color: "#2563eb",
    fontWeight: "600",
    textDecoration: "none",
  },
};

export default InstitutionLogin;
