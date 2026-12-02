
import type { Task } from '../types/task'

// Fetch tasks from our REST API.
// The optional signal allows the caller to cancel the request.
export async function getTasks(signal?: AbortSignal): Promise<Task[]> {
  const response = await fetch('/api/tasks', { signal })

  // fetch() doesn't throw automatically for HTTP errors.
  if (!response.ok) {
    throw new Error(`Failed to fetch tasks: ${response.status}`)
  }

  // Parse the JSON response into JavaScript data.
  const tasks: Task[] = await response.json()

  return tasks
}
