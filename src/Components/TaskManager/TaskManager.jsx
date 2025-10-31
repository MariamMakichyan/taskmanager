import { useEffect, useState } from "react";
import "./TaskManager.css";

function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");
  const [editTaskId, setEditTaskId] = useState(null);
  const [editValue, setEditValue] = useState("");

  
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=10")
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch((err) => console.error(err));
  }, []);

  
  const addTask = () => {
    if (!taskInput.trim()) return;

    fetch("https://jsonplaceholder.typicode.com/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: taskInput, completed: false }),
    })
      .then((res) => res.json())
      .then((data) => {
        const newTask = {
          id: tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1,
          title: data.title,
          completed: data.completed || false,
        };
        setTasks([newTask, ...tasks]);
        setTaskInput("");
      });
  };


  const removeTask = (id) => {
    fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
      method: "DELETE",
    }).then(() => {
      setTasks(tasks.filter((task) => task.id !== id));
    });
  };

 
  const toggleTask = (id, completed) => {
    fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !completed }),
    })
      .then((res) => res.json())
      .then(() => {
        setTasks(
          tasks.map((task) =>
            task.id === id ? { ...task, completed: !completed } : task
          )
        );
      });
  };


  const saveTask = (id) => {
    if (!editValue.trim()) return;

    fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editValue, completed: false }),
    })
      .then((res) => res.json())
      .then(() => {
        setTasks(
          tasks.map((task) =>
            task.id === id ? { ...task, title: editValue } : task
          )
        );
        setEditTaskId(null);
        setEditValue("");
      });
  };

  return (
    <div className="task-wrapper">
      <h2>Task Manager</h2>

      <div className="task-input-area">
        <input
          type="text"
          placeholder="Գրիր առաջադրանքը..."
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
        />
        <button onClick={addTask}>Ավելացնել</button>
      </div>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task-item">
            <div className="task-info">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id, task.completed)}
              />

              {editTaskId === task.id ? (
                <input
                  className="task-edit-input"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                />
              ) : (
                <span className={task.completed ? "done" : ""}>
                  {task.title}
                </span>
              )}
            </div>

            <div className="task-controls">
              {editTaskId === task.id ? (
                <button className="save-btn" onClick={() => saveTask(task.id)}>
                  💾
                </button>
              ) : (
                <>
                  <button
                    className="edit-btn"
                    onClick={() => {
                      setEditTaskId(task.id);
                      setEditValue(task.title);
                    }}
                  >
                    ✏️
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => removeTask(task.id)}
                  >
                    🗑️
                  </button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskManager;
