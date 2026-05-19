import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

function Sidebar({ setActiveSection }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);

    alert("Logged Out Successfully");

    navigate("/");
  };

  return (
    <div style={styles.sidebar}>
      <h2 style={styles.logo}>EcoFocus 🌱</h2>

      <button
        style={styles.button}
        onClick={() => setActiveSection("tasks")}
      >
        📋 Tasks
      </button>

      <button
        style={styles.button}
        onClick={() => setActiveSection("timer")}
      >
        ⏳ Pomodoro
      </button>

      <button
        style={styles.button}
        onClick={() => setActiveSection("plants")}
      >
        🌿 Plant Growth
      </button>
      <button
        style={styles.button}
        onClick={() => setActiveSection("progress")}
      >
      📊 Progress
      </button>

      <button style={styles.logout} onClick={handleLogout}>
        🚪 Logout
      </button>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "250px",
    backgroundColor: "#1b4332",
    color: "white",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  logo: {
  textAlign: "center",
  marginBottom: "20px",
  color: "white",
},

  button: {
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    backgroundColor: "#2d6a4f",
    color: "white",
    cursor: "pointer",
    fontSize: "16px",
  },

  logout: {
    marginTop: "auto",
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    backgroundColor: "#d62828",
    color: "white",
    cursor: "pointer",
    fontSize: "16px",
  },
};

export default Sidebar;