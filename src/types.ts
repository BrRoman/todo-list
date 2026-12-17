type Priority = "high" | "medium" | "low";

export const PRIORITY_LABELS: Record<string, string> = {
  high: "Alta",
  medium: "Media",
  low: "Baja",
};

export interface TaskType {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  completed: boolean;
  date: Date;
}

// export interface ErrorType {
//   message: string;
// }
