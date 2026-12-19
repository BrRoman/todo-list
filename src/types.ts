type Priority = "high" | "medium" | "low";

export interface TaskType {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  completed: boolean;
  date: Date;
}

export const PRIORITY_LABELS: Record<TaskType["priority"], string> = {
  high: "Alta",
  medium: "Media",
  low: "Baja",
};

export const PRIORITY_COLORS: Record<TaskType["priority"], string> = {
  high: "text-red-700",
  medium: "text-amber-700",
  low: "text-green-700",
};

export const PRIORITY_COLORS_DARK: Record<TaskType["priority"], string> = {
  high: "text-red-400",
  medium: "text-amber-400",
  low: "text-green-400",
};
