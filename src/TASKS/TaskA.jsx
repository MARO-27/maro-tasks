import { useState } from "react";

export default function TaskA() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleAdd = () => {
    if (!task || task.length < 3) return;
    setTasks([...tasks, task]);
    setTask("");
  };

  const handleDelete = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h2>Task A</h2>

      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button
        onClick={handleAdd}
        disabled={!task || task.length < 3}
      >
        Add
      </button>

      {tasks.map((t, i) => (
        <div key={i}>
          {t}
          <button onClick={() => handleDelete(i)}>
            delete
          </button>
        </div>
      ))}

      <p>Total: {tasks.length}</p>
    </div>
  );
}
