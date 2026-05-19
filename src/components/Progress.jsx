function Progress() {
  return (
    <div style={styles.container}>
      <h2>📊 Study Progress</h2>

      <div style={styles.card}>
        <h3>Tasks Completed</h3>
        <p>12 Tasks</p>
      </div>

      <div style={styles.card}>
        <h3>Study Hours</h3>
        <p>5 Hours</p>
      </div>

      <div style={styles.card}>
        <h3>Pomodoro Sessions</h3>
        <p>8 Sessions</p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
  },

  card: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "12px",
    width: "220px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
};

export default Progress;