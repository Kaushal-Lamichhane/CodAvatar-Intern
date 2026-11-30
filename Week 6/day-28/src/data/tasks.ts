
export type Task = {
  id: number
  title: string
  status: 'OPEN' | 'IN_PROGRESS' | 'DONE'
  priority: 'LOW' | 'NORMAL' | 'HIGH'
}

export const initialTasks: Task[] = [
  {
    id: 1,
    title: 'Learn React and TypeScript',
    status: 'OPEN',
    priority: 'HIGH',
  },
  {
    id: 2,
    title: 'Practice Tailwind CSS',
    status: 'IN_PROGRESS',
    priority: 'NORMAL',
  },
  {
    id: 3,
    title: 'Build a responsive dashboard',
    status: 'DONE',
    priority: 'HIGH',
  },
]
