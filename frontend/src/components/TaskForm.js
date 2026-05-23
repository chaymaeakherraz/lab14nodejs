import React, { useState } from "react";

function TaskForm({ createTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedTo, setAssignedTo] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    createTask({
      title,
      description,
      assignedTo
    });

    setTitle("");
    setDescription("");
    setAssignedTo("");
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <h2>Ajouter une tâche</h2>

      <input
        type="text"
        placeholder="Titre de la tâche"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        type="text"
        placeholder="Assignée à"
        value={assignedTo}
        onChange={(e) => setAssignedTo(e.target.value)}
      />

      <button type="submit">Ajouter</button>
    </form>
  );
}

export default TaskForm;