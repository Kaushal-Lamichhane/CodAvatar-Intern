export type Priority = "LOW" | "NORMAL" | "HIGH";

export type TaskStatus = "OPEN" | "IN_PROGRESS" | "DONE";

export interface Task {
  id: string;
  title: string;
  priority: Priority;
  status: TaskStatus;
  ownerId: string;
}

export interface TaskInput {
  title: string;
  priority: Priority;
  status: TaskStatus;
}