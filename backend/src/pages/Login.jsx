import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  //  State first
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Correct login function
  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("token", data.token);
        navigate("/home");
      } else {
        alert(data.msg);
      }
    } catch (err) {
      alert("Server error");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.logo}>CodeJudge</h1>

        <p style={styles.subtitle}>Welcome back 👋</p>

        <input
          type="email"
          placeholder="Email"
          style={styles.input}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          style={styles.input}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.button} onClick={handleLogin}>
          Login
        </button>

        <p style={styles.footer}>
          Don’t have an account?{" "}
          <span
            style={styles.link}
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    background: "#f5f7fb",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Inter, sans-serif",
  },

  card: {
    width: "360px",
    padding: "40px",
    background: "white",
    borderRadius: "12px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },

  logo: {
    fontSize: "34px",
    fontWeight: "800",
    textAlign: "center",
    color: "#1f6feb",
    marginBottom: "10px",
  },

  subtitle: {
    textAlign: "center",
    color: "#666",
    fontSize: "14px",
    marginBottom: "10px",
  },

  input: {
    padding: "12px",
    background: "#f9fafb",
    border: "1px solid #d0d7de",
    borderRadius: "8px",
    fontSize: "14px",
    outline: "none",
  },

  button: {
    padding: "12px",
    background: "#238636",
    border: "none",
    borderRadius: "8px",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "8px",
  },

  footer: {
    textAlign: "center",
    fontSize: "13px",
    color: "#666",
  },

  link: {
    color: "#1f6feb",
    cursor: "pointer",
    fontWeight: "600",
  },
};