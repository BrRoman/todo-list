import { type TaskType as TaskBase, PRIORITY_LABELS } from "../types";

interface TaskType {
  task: TaskBase;
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

const Task = ({ task, onComplete, onDelete }: TaskType) => {
  return (
    <div>
      <div className="flex">
        <strong>{task.title}</strong>
        <p>{task.description}</p>
        <p>
          Prioridad:
          {PRIORITY_LABELS[task.priority]}
        </p>
      </div>

      <button onClick={() => onComplete(task.id)}>
        {task.completed ? "Terminada" : "Pendiente"}
      </button>

      <button onClick={() => onDelete(task.id)}>Eliminar</button>
    </div>
  );
};

export default Task;
