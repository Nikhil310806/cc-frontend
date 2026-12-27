import React, { useState } from "react";
import axios from "axios";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "BACKEND_URL";

function Admin() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState("");

  const uploadFile = async () => {
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(`${BACKEND_URL}/upload`, formData);

      setResult(`
        Hash: ${res.data.hash}
        Tx: ${res.data.txHash}
      `);
    } catch (err) {
      setResult("Upload failed ❌");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.badge}>Institution Console</div>
        <h2 style={styles.title}>Admin Panel</h2>
        <p style={styles.subtitle}>
          Upload certificate to store on blockchain
        </p>

        <label style={styles.dropZone}>
          <input
            type="file"
            style={styles.fileInput}
            onChange={(e) => setFile(e.target.files[0])}
          />
          <span style={styles.fileName}>
            {file ? file.name : "Choose a certificate file to upload"}
          </span>
        </label>

        <button style={styles.button} onClick={uploadFile}>
          Upload & Store
        </button>

        {result && (
          <div style={styles.resultBox}>
            <pre style={styles.pre}>{result}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "85vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "24px",
    backgroundColor: "#f3f6fb",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "32px",
    borderRadius: "14px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 10px 25px rgba(15, 23, 42, 0.06)",
    width: "100%",
    maxWidth: "440px",
    textAlign: "center",
  },
  badge: {
    display: "inline-block",
    fontSize: "12px",
    fontWeight: "600",
    color: "#15803d",
    backgroundColor: "#dcfce7",
    padding: "4px 10px",
    borderRadius: "999px",
    marginBottom: "12px",
  },
  title: {
    margin: "0 0 6px",
    fontSize: "24px",
    color: "#0f172a",
  },
  subtitle: {
    fontSize: "14px",
    color: "#64748b",
    margin: "0 0 22px",
  },
  dropZone: {
    display: "block",
    border: "1.5px dashed #cbd5e1",
    borderRadius: "10px",
    padding: "16px",
    marginBottom: "16px",
    backgroundColor: "#f8fafc",
    cursor: "pointer",
  },
  fileInput: {
    width: "100%",
    fontSize: "13px",
    marginBottom: "8px",
  },
  fileName: {
    display: "block",
    fontSize: "12px",
    color: "#475569",
    wordBreak: "break-all",
  },
  button: {
    width: "100%",
    backgroundColor: "#16a34a",
    color: "#ffffff",
    border: "none",
    padding: "12px 20px",
    borderRadius: "8px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
  },
  resultBox: {
    marginTop: "20px",
    backgroundColor: "#0f172a",
    color: "#e2e8f0",
    padding: "14px",
    borderRadius: "8px",
    textAlign: "left",
    fontSize: "12px",
    overflowX: "auto",
  },
  pre: {
    margin: 0,
    whiteSpace: "pre-wrap",
    wordBreak: "break-all",
  },
};

export default Admin;
