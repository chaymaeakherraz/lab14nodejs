import React from "react";
import TaskItem from "./TaskItem";

function TaskList({ tasks, filter, toggleTaskStatus, deleteTask }) {
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.done;
    if (filter === "completed") return task.done;
    return true;
  });

  if (filteredTasks.length === 0) {
    return <p className="empty">Aucune tâche à afficher</p>;
  }

  return (
    <div className="task-list">
      {filteredTasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          toggleTaskStatus={toggleTaskStatus}
          deleteTask={deleteTask}
        />
      ))}
    </div>
  );
}

export default TaskList;