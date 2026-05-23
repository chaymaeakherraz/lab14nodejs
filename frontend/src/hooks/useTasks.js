import { useState, useEffect } from "react";
import axios from "axios";
import { io } from "socket.io-client";

const API_URL = "http://localhost:4000/api/tasks";
const socket = io("http://localhost:4000");

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTasks();

    socket.on("taskCreated", (newTask) => {
      setTasks((prev) => [newTask, ...prev]);
    });

    socket.on("taskUpdated", (updatedTask) => {
      setTasks((prev) =>
        prev.map((task) =>
          task._id === updatedTask._id ? updatedTask : task
        )
      );
    });

    socket.on("taskDeleted", (taskId) => {
      setTasks((prev) => prev.filter((task) => task._id !== taskId));
    });

    return () => {
      socket.off("taskCreated");
      socket.off("taskUpdated");
      socket.off("taskDeleted");
    };
  }, []);

  const fetchTasks = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(API_URL);
      setTasks(response.data);
      setError("");
    } catch (err) {
      setError("Erreur lors du chargement des tâches");
    } finally {
      setIsLoading(false);
    }
  };

  const createTask = async (taskData) => {
    const response = await axios.post(API_URL, taskData);
    const newTask = response.data;

    setTasks((prev) => [newTask, ...prev]);
    socket.emit("taskCreated", newTask);
  };

  const updateTask = async (id, taskData) => {
    const response = await axios.put(`${API_URL}/${id}`, taskData);
    const updatedTask = response.data;

    setTasks((prev) =>
      prev.map((task) => (task._id === id ? updatedTask : task))
    );

    socket.emit("taskUpdated", updatedTask);
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API_URL}/${id}`);

    setTasks((prev) => prev.filter((task) => task._id !== id));
    socket.emit("taskDeleted", id);
  };

  const toggleTaskStatus = async (id, currentStatus) => {
    await updateTask(id, { done: !currentStatus });
  };

  return {
    tasks,
    isLoading,
    error,
    createTask,
    deleteTask,
    toggleTaskStatus
  };
}