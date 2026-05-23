import React, { useState } from "react";
import { useTasks } from "./hooks/useTasks";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import TaskFilter from "./components/TaskFilter";
import "./App.css";

function App() {
  const {
    tasks,
    isLoading,
    error,
    createTask,
    deleteTask,
    toggleTaskStatus
  } = useTasks();

  const [filter, setFilter] = useState("all");

  return (
    <div className="app">
      <header>
        <h1>Gestionnaire de Tâches Collaboratif</h1>
        <p>Application temps réel avec React, Node.js, MongoDB et Socket.IO</p>
      </header>

      <main className="container">
        <TaskForm createTask={createTask} />

        <section className="tasks-container">
          <div className="tasks-header">
            <h2>Liste des tâches</h2>
            <TaskFilter filter={filter} setFilter={setFilter} />
          </div>

          {isLoading ? (
            <p>Chargement...</p>
          ) : error ? (
            <p className="error">{error}</p>
          ) : (
            <TaskList
              tasks={tasks}
              filter={filter}
              toggleTaskStatus={toggleTaskStatus}
              deleteTask={deleteTask}
            />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;