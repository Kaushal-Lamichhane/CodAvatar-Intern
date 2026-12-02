// Defines the structure of a task returned by our REST API.
export interface Task {
  id: string
  title: string
  description: string
  status: 'OPEN' | 'IN_PROGRESS' | 'DONE'
  priority: 'LOW' | 'NORMAL' | 'HIGH'
}