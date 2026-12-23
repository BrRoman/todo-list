import type { TaskType } from "../types";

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
