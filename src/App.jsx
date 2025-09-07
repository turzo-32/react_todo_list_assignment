import { useState } from "react";
import "./App.css"; 

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  const removeTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const clearAll = () => {
    setTasks([]);
  };

  return (
    <div className="app">
      <h1>Todo List Lite</h1>

      <div className="controls">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter a task"
        />
        <button onClick={addTask}>Add</button>
        <button className="clear" onClick={clearAll} disabled={tasks.length === 0}>
          Clear All
        </button>
      </div>

      <ul>
        {tasks.map((t, index) => (
          <li key={index} onClick={() => removeTask(index)}>
            {t}
          </li>
        ))}
      </ul>
      <p className="hint">Click on a task to remove it</p>
    </div>
  );
}

export default App;