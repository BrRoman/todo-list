import type { TaskType } from "../types.ts";

interface ListType {
  tasks: TaskType[];
  onCompleteTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

const List = ({ tasks, onCompleteTask, onDeleteTask }: ListType) => {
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
