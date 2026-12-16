export interface Task {
  id: string;
  title: string;
  description: string;
  priority: string;
  completed: boolean;
}

export interface Tasks {
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
}

export interface TaskForm {
  displayForm: boolean;
  toggleForm: () => void;
}
