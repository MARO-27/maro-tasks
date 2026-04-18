import { useState } from "react";
import TaskA from "./TASKS/TaskA.jsx";
import TaskB from "./TASKS/TaskB.jsx";
import TaskD from "./TASKS/TaskD.jsx";

const taskMap = {
  a: { label: "Task A", Component: TaskA },
  b: { label: "Task B", Component: TaskB },
  d: { label: "Task D", Component: TaskD },
};

const styles = {
  page: {
    padding: "32px 24px 48px",
    maxWidth: 980,
    margin: "0 auto",
    fontFamily: "var(--sans)",
    color: "var(--text)",
  },
  title: {
    fontSize: "3rem",
    margin: 0,
    marginBottom: 24,
    color: "var(--text-h)",
    lineHeight: 1.05,
  },
  nav: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 12,
    background: "rgba(170, 59, 255, 0.06)",
    border: "1px solid rgba(170, 59, 255, 0.2)",
    padding: 12,
    borderRadius: 14,
    marginBottom: 28,
  },
  button: {
    minWidth: 110,
    padding: "10px 16px",
    borderRadius: 999,
    border: "1px solid transparent",
    fontWeight: 600,
    cursor: "pointer",
    transition: "transform 0.2s ease, background 0.2s ease, color 0.2s ease",
  },
  activeButton: {
    background: "var(--text-h)",
    color: "#000000ff",
    transform: "scale(1.02)",
  },
  section: {
    background: "var(--bg)",
    border: "1px solid var(--border)",
    borderRadius: 24,
    boxShadow: "0 24px 80px rgba(0, 0, 0, 0.08)",
    padding: 28,
  },
};

export default function App() {
  const [activeTask, setActiveTask] = useState("a");
  const ActiveComponent = taskMap[activeTask].Component;

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>My App</h1>

      <nav style={styles.nav}>
        {Object.entries(taskMap).map(([key, task]) => (
          <button
            key={key}
            type="button"
            onClick={() => setActiveTask(key)}
            style={{
              ...styles.button,
              ...(activeTask === key ? styles.activeButton : {
                background: "#fff",
                color: "var(--text)",
                borderColor: "rgba(0, 0, 0, 0.08)",
              }),
            }}
          >
            {task.label}
          </button>
        ))}
      </nav>

      <section style={styles.section}>
        <ActiveComponent />
      </section>
    </div>
  );
}
