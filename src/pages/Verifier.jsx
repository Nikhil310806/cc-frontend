import React, { useState } from "react";
import axios from "axios";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "BACKEND_URL";

function Verifier() {
  const [file, setFile] = useState(null);
  const [hash, setHash] = useState("");
  const [result, setResult] = useState(null);

  const verifyFile = async () => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await axios.post(`${BACKEND_URL}/verify`, formData);
    setResult(res.data);
  };

  const verifyHash = async () => {
    const res = await axios.post(`${BACKEND_URL}/verify-hash`, {
      hash,
    });
    setResult(res.data);
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.headerCard}>
          <span style={styles.badge}>Public Verification</span>
          <h2 style={styles.title}>🔍 Verifier Panel</h2>
          <p style={styles.subtitle}>
            Verify certificate authenticity by uploading a file or entering its
            hash.
          </p>
        </div>

        <div style={styles.grid}>
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Verify by Upload</h3>
            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
              style={styles.fileInput}
            />
            <button onClick={verifyFile} style={styles.primaryBtn}>
              Verify File
            </button>
          </div>

          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Verify by Hash</h3>
            <input
              type="text"
              placeholder="Enter hash"
              onChange={(e) => setHash(e.target.value)}
              style={styles.input}
            />
            <button onClick={verifyHash} style={styles.secondaryBtn}>
              Verify Hash
            </button>
          </div>
        </div>

        {result && (
          <div style={styles.resultCard}>
            <h3
              style={{
                ...styles.resultStatus,
                color: result.valid ? "#15803d" : "#b91c1c",
              }}
            >
              {result.valid ? "✅ Valid" : "❌ Invalid"}
            </h3>

            {result.certificate && (
              <div style={styles.certDetails}>
                <p style={styles.detailRow}>
                  <b>Name:</b> {result.certificate.studentName}
                </p>
                <p style={styles.detailRow}>
                  <b>File:</b> {result.certificate.fileName}
                </p>

                <a
                  href={`${BACKEND_URL}/${result.certificate.filePath}`}
                  target="_blank"
                  rel="noreferrer"
                  style={styles.link}
                >
                  View Certificate 📄
                </a>
              </div>
            )}
          </div>
        )}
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
    maxWidth: "860px",
    margin: "0 auto",
  },
  headerCard: {
    backgroundColor: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    padding: "24px",
    marginBottom: "20px",
  },
  badge: {
    display: "inline-block",
    fontSize: "12px",
    fontWeight: "600",
    color: "#1d4ed8",
    backgroundColor: "#dbeafe",
    padding: "3px 10px",
    borderRadius: "999px",
    marginBottom: "8px",
  },
  title: {
    margin: "0 0 6px",
    fontSize: "26px",
    color: "#0f172a",
  },
  subtitle: {
    margin: 0,
    fontSize: "14px",
    color: "#64748b",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
  },
  section: {
    backgroundColor: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    padding: "22px",
    boxShadow: "0 6px 18px rgba(15, 23, 42, 0.04)",
  },
  sectionTitle: {
    margin: "0 0 14px",
    fontSize: "17px",
    color: "#0f172a",
  },
  fileInput: {
    display: "block",
    width: "100%",
    marginBottom: "14px",
    fontSize: "13px",
  },
  input: {
    display: "block",
    width: "100%",
    boxSizing: "border-box",
    padding: "10px 12px",
    marginBottom: "14px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
  },
  primaryBtn: {
    width: "100%",
    padding: "11px 16px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    fontWeight: "600",
    cursor: "pointer",
  },
  secondaryBtn: {
    width: "100%",
    padding: "11px 16px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#0f172a",
    color: "#ffffff",
    fontWeight: "600",
    cursor: "pointer",
  },
  resultCard: {
    marginTop: "22px",
    backgroundColor: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    padding: "22px",
    boxShadow: "0 6px 18px rgba(15, 23, 42, 0.05)",
  },
  resultStatus: {
    margin: "0 0 12px",
    fontSize: "20px",
  },
  certDetails: {
    backgroundColor: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    padding: "14px",
  },
  detailRow: {
    margin: "0 0 6px",
    fontSize: "14px",
    color: "#334155",
    wordBreak: "break-all",
  },
  link: {
    display: "inline-block",
    marginTop: "6px",
    color: "#2563eb",
    fontWeight: "600",
    textDecoration: "none",
    fontSize: "14px",
  },
};

export default Verifier;
