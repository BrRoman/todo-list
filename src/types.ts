type Priority = 1 | 2 | 3;

export interface TaskType {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  completed: boolean;
  date: Date;
}

export const PRIORITY_LABELS: Record<TaskType["priority"], string> = {
  1: "Alta",
  2: "Media",
  3: "Baja",
};

export const PRIORITY_COLORS: Record<TaskType["priority"], string> = {
  1: "text-red-700",
  2: "text-amber-700",
  3: "text-green-700",
};

export const PRIORITY_COLORS_DARK: Record<TaskType["priority"], string> = {
  1: "text-red-400",
  2: "text-amber-400",
  3: "text-green-400",
};
