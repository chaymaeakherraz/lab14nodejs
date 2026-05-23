import React from "react";

function TaskItem({ task, toggleTaskStatus, deleteTask }) {
  return (
    <div className={`task-item ${task.done ? "done" : ""}`}>
      <div>
        <h3>{task.title}</h3>

        {task.description && <p>{task.description}</p>}

        {task.assignedTo && (
          <small>Assignée à : {task.assignedTo}</small>
        )}

        <br />

        <small>
          Créée le : {new Date(task.createdAt).toLocaleDateString()}
        </small>
      </div>

      <div className="actions">
        <button onClick={() => toggleTaskStatus(task._id, task.done)}>
          {task.done ? "Non terminée" : "Terminée"}
        </button>

        <button className="delete" onClick={() => deleteTask(task._id)}>
          Supprimer
        </button>
      </div>
    </div>
  );
}

export default TaskItem;