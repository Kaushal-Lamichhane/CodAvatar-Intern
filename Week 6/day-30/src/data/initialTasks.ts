// src/data/initialTasks.ts

import type { Task } from '../types/task'

// Generate repeatable sample data for performance testing.
export const initialTasks: Task[] = Array.from(
  { length: 500 },
  (_, index) => ({
    id: String(index + 1),
    title: `Review task ${index + 1}`,
    description: `This is sample task number ${index + 1}.`,
    status:
      index % 3 === 0
        ? 'DONE'
        : index % 3 === 1
          ? 'OPEN'
          : 'IN_PROGRESS',
    priority:
      index % 3 === 0
        ? 'HIGH'
        : index % 3 === 1
          ? 'NORMAL'
          : 'LOW',
  }),
)