import React, { useState, useEffect } from "react";
import axios from "axios";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "BACKEND_URL";

function InstitutionDashboard() {
  const [name, setName] = useState("");
  const [file, setFile] = useState(null);
  const [logs, setLogs] = useState([]);
  const [studentName, setStudentName] = useState("");
  const [studentId, setStudentId] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (token) {
      const payload = JSON.parse(atob(token.split(".")[1]));
      setName(payload.name);
    } else {
      window.location.href = "/";
    }

    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const res = await axios.get(`${BACKEND_URL}/logs`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setLogs(res.data);
    } catch (err) {
      console.log(err);
      alert("Error fetching logs");
    }
  };

  const uploadSingle = async () => {
    if (!file || !studentName || !studentId) {
      return alert("Fill all fields !!");
    }

    try {
      const formData = new FormData();

      formData.append("file", file);
      formData.append("studentName", studentName);
      formData.append("studentId", studentId);

      await axios.post(`${BACKEND_URL}/upload`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Uploaded successfully ✅");

      setFile(null);
      setStudentName("");
      setStudentId("");

      fetchLogs();
    } catch (err) {
      console.log(err);
      alert("Upload failed ❌");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <div>
            <span style={styles.badge}>Institution Dashboard</span>
            <h2 style={styles.title}>🏫 {name}</h2>
          </div>
          <button onClick={logout} style={styles.logout}>
            Logout
          </button>
        </div>

        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>📤 Upload Certificate</h3>

          <input
            type="text"
            placeholder="Student Name"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            style={styles.input}
          />

          <input
            type="text"
            placeholder="Student ID"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            style={styles.input}
          />

          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            style={styles.fileInput}
          />

          <button onClick={uploadSingle} style={styles.primaryBtn}>
            Upload
          </button>
        </div>

        <div style={styles.sectionFull}>
          <h3 style={styles.sectionTitle}>📜 Upload Logs</h3>

          {logs.length === 0 ? (
            <p style={styles.emptyText}>No uploads yet</p>
          ) : (
            logs.map((log, index) => (
              <div key={index} style={styles.card}>
                <p style={styles.cardRow}>
                  <b>File:</b> {log.fileName}
                </p>
                <p style={styles.cardRow}>
                  <b>Student ID:</b> {log.studentId}
                </p>
                <p style={styles.cardRow}>
                  <b>Hash:</b> <span style={styles.mono}>{log.hash}</span>
                </p>

                <a
                  href={`${BACKEND_URL}/${log.filePath}`}
                  target="_blank"
                  rel="noreferrer"
                  style={styles.link}
                >
                  View Certificate 📄
                </a>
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
    maxWidth: "920px",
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
    marginBottom: "22px",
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
  section: {
    backgroundColor: "#ffffff",
    padding: "22px",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    boxShadow: "0 6px 18px rgba(15, 23, 42, 0.04)",
  },
  sectionFull: {
    marginTop: "22px",
    backgroundColor: "#ffffff",
    padding: "22px",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    boxShadow: "0 6px 18px rgba(15, 23, 42, 0.04)",
  },
  sectionTitle: {
    margin: "0 0 14px",
    fontSize: "17px",
    color: "#0f172a",
  },
  input: {
    display: "block",
    width: "100%",
    boxSizing: "border-box",
    padding: "10px 12px",
    marginBottom: "12px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
  },
  fileInput: {
    display: "block",
    width: "100%",
    marginBottom: "14px",
    fontSize: "13px",
  },
  primaryBtn: {
    width: "100%",
    padding: "10px 16px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    fontWeight: "600",
    cursor: "pointer",
  },
  emptyText: {
    color: "#64748b",
    margin: 0,
  },
  card: {
    border: "1px solid #e2e8f0",
    padding: "16px",
    marginTop: "12px",
    borderRadius: "10px",
    backgroundColor: "#f8fafc",
  },
  cardRow: {
    margin: "0 0 6px",
    fontSize: "14px",
    color: "#334155",
    wordBreak: "break-all",
  },
  mono: {
    fontFamily: "monospace",
    fontSize: "12px",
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

export default InstitutionDashboard;
