import type { Task, Tasks } from "../types";

const List = ({ tasks, setTasks }: Tasks) => {
  // Manejar marcar tarea como completada:
  const handleCompleted = (id: string) => {
    const newTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task,
    );
    setTasks(newTasks);
  };

  // Manejar la eliminación de una tarea:
  const handleDelete = (id: string) => {
    const newTasks = tasks.filter((task) => task.id !== id);
    setTasks(newTasks);
  };

  return (
    <ul>
      {tasks.map((task: Task) => (
        <li key={task.id}>
          <div>
            <strong>{task.title}</strong>
            <p>{task.description}</p>
            <small>
              Prioridad:{" "}
              {{ high: "Alta", medium: "Media", low: "Baja" }[task.priority]}
            </small>
          </div>

          <button onClick={() => handleCompleted(task.id)}>
            {task.completed ? "Terminada" : "Pendiente"}
          </button>

          <button onClick={() => handleDelete(task.id)}>Eliminar</button>
        </li>
      ))}
    </ul>
  );
};

export default List;
