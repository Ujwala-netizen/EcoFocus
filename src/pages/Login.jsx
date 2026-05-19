import { useState } from "react";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Signup Successful");
    } catch (error) {
      alert(error.message);
    }
  };

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login Successful");
      navigate("/dashboard");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h1 style={{ color: "#1b4332", fontSize: "42px" }}>
          EcoFocus 🌱
        </h1>

        <p style={{ color: "#52796f" }}>
          Smart Productivity Dashboard
        </p>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button onClick={handleLogin} style={styles.button}>
          Login
        </button>

        <button onClick={handleSignup} style={styles.button}>
          Signup
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
    "linear-gradient(135deg, #d8f3dc, #b7e4c7, #edf6f9)",
  },

  box: {
    background: "rgba(255, 255, 255, 0.75)",
    backdropFilter: "blur(12px)",
    boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
    padding: "40px",
    borderRadius: "18px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    width: "320px",
  },

  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "none",
  },

  button: {
    padding: "10px",
    border: "none",
    borderRadius: "5px",
    backgroundColor: "#4caf50",
    color: "white",
    cursor: "pointer",
  },
};

export default Login;
