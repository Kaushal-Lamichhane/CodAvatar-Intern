import { Link } from 'react-router-dom'
import type { Task } from '../types/task'

type TaskCardProps = {
  task: Task
}

function TaskCard({ task }: TaskCardProps) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="break-words font-semibold text-slate-900">
            {task.title}
          </h3>

          <p className="mt-1 text-sm text-slate-600">
            {task.description}
          </p>
        </div>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
          {task.status.replace('_', ' ')}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-slate-500">
          Priority: {task.priority}
        </span>

        <Link
          to={`/tasks/${task.id}`}
          className="rounded-md px-2 py-1 text-sm font-medium text-blue-700 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          View details
        </Link>
      </div>
    </article>
  )
}

export default TaskCard