import type { TaskType } from "../types";

/**
 * Esta función devuelve un arreglo de tareas filtradas según los parametros de intrada.
 * @param {TaskType[]} tasks - La lista de todas las tareas a filtrar.
 * @param {('all'|'pending'|'completed')} show - Qué tareas pintar.
 * @param {('title'|'priority'|'date')}sort - Según qué campo filtrar.
 * @param {('ascending'|'descending')}order - En qué dirección ordenar las tareas.
 * @returns {TaskType[]} El arreglo de las tareas filtradas y ordenadas.
 */
const setVisibleTasks = (
  tasks: TaskType[],
  show: string,
  sort: string,
  order: string,
): TaskType[] => {
  return [...tasks]
    .filter((task) => {
      if (show === "pending") return !task.completed;
      if (show === "completed") return task.completed;
      return true;
    })
    .sort((a, b) => {
      if (sort === "title") {
        if (order === "ascending") {
          return a.title.localeCompare(b.title);
        } else {
          return b.title.localeCompare(a.title);
        }
      }
      if (sort === "priority") {
        if (order === "ascending") {
          return a.priority - b.priority;
        } else {
          return b.priority - a.priority;
        }
      }
      if (sort === "date") {
        if (order === "ascending") {
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        } else {
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        }
      }
      return 0;
    });
};

export default setVisibleTasks;
