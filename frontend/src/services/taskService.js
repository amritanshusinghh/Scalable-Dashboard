import api from "./api";

export const fetchTasks = () => api.get("/tasks");
export const createTask = (title) => api.post("/tasks", { title });
export const toggleTask = (id) => api.put(`/tasks/${id}`);
export const deleteTask = (id) => api.delete(`/tasks/${id}`);
