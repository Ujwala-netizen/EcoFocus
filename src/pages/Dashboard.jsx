import { useState } from "react";

import Sidebar from "../components/Sidebar";
import TaskManager from "../components/TaskManager";
import PomodoroTimer from "../components/PomodoroTimer";
import PlantGrowth from "../components/PlantGrowth";
import Progress from "../components/Progress";

function Dashboard() {
  const [activeSection, setActiveSection] = useState("tasks");

  const renderSection = () => {
    switch (activeSection) {
      case "tasks":
        return <TaskManager />;

      case "timer":
        return <PomodoroTimer />;

      case "plants":
        return <PlantGrowth />;

      default:
        return <TaskManager />;
      
      case "progress":
        return <Progress />;
    }
  };

  return (
    <div style={styles.container}>
      <Sidebar setActiveSection={setActiveSection} />

      <div style={styles.content}>
        <h1 style={styles.heading}>EcoFocus Dashboard 🌱</h1>

        {renderSection()}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
    backgroundColor: "#f4f7f9",
  },

  content: {
    flex: 1,
    padding: "30px",
  },

  heading: {
    marginBottom: "20px",
    color: "#2e7d32",
  },
};

export default Dashboard;