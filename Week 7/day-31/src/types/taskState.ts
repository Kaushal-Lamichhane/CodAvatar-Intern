import type { Task } from './task'

// Our UI can be in one of three request states.
export type TaskState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; tasks: Task[] }