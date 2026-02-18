import { useState } from "react";
import "./stylesheet.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [date, setDate] = useState("");

  function addTask() {
    if (task === "") return;

    setTasks([...tasks, { text: task, date }]);
    setTask("");
    setDate("");
  }

  function deleteTask(index) {
    setTasks(tasks.filter((_, i) => i !== index));
  }

  return (
    <div className="app">
      <h1 className="heading1">MY TASK</h1>

      <div className="inputBox">
        <input
          type="text"
          placeholder="Enter task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>Add Task</button>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <div className="taskBox">
        <ul>
          {tasks.map((t, index) => (
            <li key={index}>
              <div className="taskText">
                <strong>{t.text}</strong>
                <span> ({t.date || "No date"})</span>
              </div>

              <button
                className="deleteBtn"
                onClick={() => deleteTask(index)}
              >
                −
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;





