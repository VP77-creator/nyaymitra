import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

const Login = ({ onSuccess, onSwitchToSignup }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!email || !password) {
      setError("Email and password are required");
      setLoading(false);
      return;
    }

    const result = await login(email, password);

    if (result.success) {
      onSuccess();
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>⚖️ Login to NyayMitra</h1>
        <p style={styles.subtitle}>Access your legal profile and cases</p>

        {error && <div style={styles.errorBox}>{error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={styles.input}
            />
          </div>

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div style={styles.divider}>OR</div>

        <button onClick={onSwitchToSignup} style={styles.switchButton}>
          Create New Account
        </button>

        <p style={styles.demo}>
          Demo Login:
          <br />
          Email: amit.joshi@email.com
          <br />
          Password: password123
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFDF0",
    padding: "16px"
  },
  card: {
    width: "100%",
    maxWidth: "450px",
    backgroundColor: "white",
    borderRadius: "16px",
    padding: "40px",
    boxShadow: "0 8px 32px rgba(184, 134, 11, 0.15)",
    border: "1px solid #FFD700"
  },
  title: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#1a1400",
    marginBottom: "8px",
    textAlign: "center"
  },
  subtitle: {
    fontSize: "14px",
    color: "#7a6a00",
    textAlign: "center",
    marginBottom: "24px"
  },
  errorBox: {
    backgroundColor: "#FFE4E1",
    color: "#C1272D",
    padding: "12px 16px",
    borderRadius: "8px",
    marginBottom: "16px",
    fontSize: "14px",
    border: "1px solid #FF6B6B"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    marginBottom: "24px"
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px"
  },
  label: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#1a1400"
  },
  input: {
    padding: "12px 16px",
    border: "1px solid #E8C84A",
    borderRadius: "8px",
    fontSize: "14px",
    fontFamily: "inherit",
    transition: "all 0.3s",
    outline: "none",
    boxSizing: "border-box"
  },
  button: {
    padding: "12px 24px",
    backgroundColor: "#FFD700",
    color: "#1a1400",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s",
    marginTop: "8px"
  },
  divider: {
    textAlign: "center",
    color: "#7a6a00",
    fontSize: "12px",
    fontWeight: "600",
    marginBottom: "16px"
  },
  switchButton: {
    width: "100%",
    padding: "12px 24px",
    backgroundColor: "transparent",
    color: "#B8860B",
    border: "2px solid #FFD700",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s",
    marginBottom: "16px"
  },
  demo: {
    fontSize: "12px",
    color: "#7a6a00",
    textAlign: "center",
    backgroundColor: "#FFF8DC",
    padding: "12px",
    borderRadius: "8px",
    marginTop: "16px",
    lineHeight: "1.6"
  }
};

export default Login;
