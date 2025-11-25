import { getToken } from "../utils/auth";
import { useEffect, useState } from "react";
import { API } from "../api/axios";
import { logout } from "../utils/auth";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const loadTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  const createTask = async () => {
    await API.post("/tasks", { title });
    setTitle("");
    loadTasks();
  };
const deleteTask = async (id) => {
  await API.delete(`/tasks/${id}`);
  loadTasks();
};

  useEffect(() => {
    loadTasks();
  }, []);
useEffect(() => {
  if (!getToken()) {
    window.location.href = "/";
  }
  loadTasks();
}, []);

  return (
    <div>
      <h2>Dashboard</h2>
      <button onClick={() => { logout(); window.location.href = "/"; }}>
        Logout
      </button>

      <h3>Create Task</h3>
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <button onClick={createTask}>Add</button>

      <h3>Your Tasks</h3>
      <ul>
  {tasks.map(t => (
    <li key={t.id}>
      {t.title}
      <button onClick={() => deleteTask(t.id)}>❌</button>
    </li>
  ))}
</ul>

    </div>
  );
}
