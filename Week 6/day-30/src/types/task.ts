// src/types/task.ts

// Keep task status values consistent throughout the application.
export type TaskStatus = 'OPEN' | 'IN_PROGRESS' | 'DONE'

export type TaskPriority = 'LOW' | 'NORMAL' | 'HIGH'

export type Task = {
  id: string
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
}