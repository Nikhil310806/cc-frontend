import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "BACKEND_URL";

function Student() {
  const [certificates, setCertificates] = useState([]);

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        const res = await axios.get(`${BACKEND_URL}/student`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setCertificates(res.data);
      } catch (err) {
        alert("Unauthorized ❌");
      }
    };

    fetchCertificates();
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <div>
            <span style={styles.badge}>Student Portal</span>
            <h2 style={styles.title}>🎓 Student Dashboard</h2>
          </div>
          <button onClick={logout} style={styles.logout}>
            Logout
          </button>
        </div>

        <div style={styles.cardContainer}>
          {certificates.length === 0 ? (
            <div style={styles.emptyBox}>
              <p style={styles.emptyText}>No certificates found</p>
            </div>
          ) : (
            certificates.map((cert, index) => (
              <div key={index} style={styles.card}>
                <h3 style={styles.cardTitle}>{cert.fileName}</h3>
                <p style={styles.cardRow}>
                  <b>Student ID:</b> {cert.studentId}
                </p>
                <p style={styles.cardRow}>
                  <b>Hash:</b>
                  <br />
                  <span style={styles.mono}>{cert.hash}</span>
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f3f6fb",
    padding: "32px 20px",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  container: {
    maxWidth: "960px",
    margin: "0 auto",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#ffffff",
    padding: "20px 24px",
    borderRadius: "14px",
    border: "1px solid #e2e8f0",
    marginBottom: "24px",
  },
  badge: {
    display: "inline-block",
    fontSize: "12px",
    fontWeight: "600",
    color: "#1d4ed8",
    backgroundColor: "#dbeafe",
    padding: "3px 10px",
    borderRadius: "999px",
    marginBottom: "6px",
  },
  title: {
    margin: 0,
    fontSize: "24px",
    color: "#0f172a",
  },
  logout: {
    padding: "9px 16px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    backgroundColor: "#ffffff",
    color: "#0f172a",
    fontWeight: "600",
    cursor: "pointer",
  },
  cardContainer: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "18px",
  },
  emptyBox: {
    width: "100%",
    backgroundColor: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    padding: "36px",
    textAlign: "center",
  },
  emptyText: {
    margin: 0,
    color: "#64748b",
  },
  card: {
    backgroundColor: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    padding: "22px",
    width: "100%",
    maxWidth: "420px",
    boxShadow: "0 6px 18px rgba(15, 23, 42, 0.05)",
    wordBreak: "break-all",
    textAlign: "left",
  },
  cardTitle: {
    margin: "0 0 10px",
    fontSize: "18px",
    color: "#0f172a",
  },
  cardRow: {
    margin: "0 0 8px",
    fontSize: "14px",
    color: "#334155",
  },
  mono: {
    fontFamily: "monospace",
    fontSize: "12px",
    color: "#475569",
  },
};

export default Student;
