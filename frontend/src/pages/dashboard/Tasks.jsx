import React, { useEffect, useState } from "react";
import {
  fetchTasks,
  createTask,
  deleteTask,
  toggleTask
} from "../../services/taskService";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [search, setSearch] = useState("");

  const loadTasks = async () => {
    const res = await fetchTasks();
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const addTask = async () => {
    if (!title.trim()) return;
    await createTask(title);
    setTitle("");
    loadTasks();
  };

  const filteredTasks = tasks.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-4">
      <div className="card shadow-sm">
        <div className="card-body">
          <h4 className="mb-3">Task Manager</h4>

          {/* Add task */}
          <div className="input-group mb-3">
            <input
              className="form-control"
              placeholder="New task..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <button className="btn btn-primary" onClick={addTask}>
              Add
            </button>
          </div>

          {/* Search */}
          <input
            className="form-control mb-3"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* Tasks */}
          {filteredTasks.length === 0 ? (
            <p className="text-muted text-center">
              No tasks found
            </p>
          ) : (
            <ul className="list-group">
              {filteredTasks.map((task) => (
                <li
                  key={task._id}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <div>
                    <input
                      type="checkbox"
                      className="form-check-input me-2"
                      checked={task.completed}
                      onChange={() => toggleTask(task._id).then(loadTasks)}
                    />
                    <span
                      style={{
                        textDecoration: task.completed
                          ? "line-through"
                          : "none"
                      }}
                    >
                      {task.title}
                    </span>
                  </div>

                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() =>
                      deleteTask(task._id).then(loadTasks)
                    }
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Tasks;
