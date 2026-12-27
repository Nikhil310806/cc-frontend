import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.inner}>
        <div style={styles.header}>
          <span style={styles.pill}>Blockchain Verification</span>
          <h1 style={styles.title}>🔗 CertChain</h1>
          <p style={styles.subtitle}>
            Blockchain-Based Certificate Verification System
          </p>
        </div>

        <div style={styles.description}>
          <p style={styles.descriptionText}>
            CertChain ensures secure and tamper-proof certificate verification
            using blockchain technology. Institutions can upload certificates,
            students can access them, and verifiers can instantly validate
            authenticity.
          </p>
        </div>

        <div style={styles.cardContainer}>
          <div style={styles.card}>
            <div style={styles.cardIcon}>🏫</div>
            <h2 style={styles.cardTitle}>Institution</h2>
            <p style={styles.cardText}>Upload and manage certificates</p>
            <button
              style={styles.button}
              onClick={() => navigate("/institution-login")}
            >
              Go
            </button>
          </div>

          <div style={styles.card}>
            <div style={styles.cardIcon}>🎓</div>
            <h2 style={styles.cardTitle}>Student</h2>
            <p style={styles.cardText}>View your certificates</p>
            <button style={styles.button} onClick={() => navigate("/login")}>
              Go
            </button>
          </div>

          <div style={styles.card}>
            <div style={styles.cardIcon}>🔍</div>
            <h2 style={styles.cardTitle}>Verifier</h2>
            <p style={styles.cardText}>Verify certificate authenticity</p>
            <button
              style={styles.button}
              onClick={() => navigate("/verifier")}
            >
              Go
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    padding: "48px 20px",
    backgroundColor: "#f3f6fb",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  inner: {
    maxWidth: "960px",
    margin: "0 auto",
    textAlign: "center",
  },
  header: {
    marginBottom: "18px",
  },
  pill: {
    display: "inline-block",
    fontSize: "12px",
    fontWeight: "600",
    color: "#1d4ed8",
    backgroundColor: "#dbeafe",
    padding: "4px 12px",
    borderRadius: "999px",
    marginBottom: "12px",
  },
  title: {
    margin: "0 0 8px",
    fontSize: "38px",
    color: "#0f172a",
  },
  subtitle: {
    margin: 0,
    fontSize: "17px",
    color: "#475569",
  },
  description: {
    maxWidth: "640px",
    margin: "0 auto 40px",
  },
  descriptionText: {
    margin: 0,
    fontSize: "15px",
    lineHeight: 1.65,
    color: "#64748b",
  },
  cardContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "22px",
    flexWrap: "wrap",
  },
  card: {
    backgroundColor: "#ffffff",
    border: "1px solid #e2e8f0",
    padding: "28px 22px",
    width: "260px",
    borderRadius: "14px",
    boxShadow: "0 8px 20px rgba(15, 23, 42, 0.05)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  cardIcon: {
    fontSize: "30px",
    marginBottom: "10px",
  },
  cardTitle: {
    margin: "0 0 8px",
    fontSize: "20px",
    color: "#0f172a",
  },
  cardText: {
    margin: "0 0 20px",
    fontSize: "14px",
    color: "#64748b",
    flexGrow: 1,
  },
  button: {
    width: "100%",
    padding: "10px 16px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },
};

export default Home;
