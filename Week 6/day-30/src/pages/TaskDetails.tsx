import { Link, useParams } from 'react-router-dom'
import type { Task } from '../types/task'

type TaskDetailsProps = {
  tasks: Task[]
}

function TaskDetails({ tasks }: TaskDetailsProps) {
  const { taskId } = useParams()

  // Find the task matching the ID in the URL.
  const task = tasks.find((item) => item.id === taskId)

  if (!task) {
    return (
      <main className="mx-auto max-w-3xl p-6">
        <h1 className="text-2xl font-bold">
          Task not found
        </h1>

        <p className="mt-2 text-slate-600">
          The requested task does not exist.
        </p>

        <Link
          to="/"
          className="mt-4 inline-block text-blue-700 underline"
        >
          Return to dashboard
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-3xl space-y-5 p-6">
      <Link
        to="/"
        className="text-sm font-medium text-blue-700 underline"
      >
        ← Back to dashboard
      </Link>

      <article className="rounded-xl border border-slate-200 bg-white p-6">
        <h1 className="break-words text-2xl font-bold text-slate-900">
          {task.title}
        </h1>

        <p className="mt-3 text-slate-600">
          {task.description}
        </p>

        <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-slate-500">
              Status
            </dt>
            <dd className="font-semibold text-slate-900">
              {task.status.replace('_', ' ')}
            </dd>
          </div>

          <div>
            <dt className="text-sm text-slate-500">
              Priority
            </dt>
            <dd className="font-semibold text-slate-900">
              {task.priority}
            </dd>
          </div>
        </dl>
      </article>
    </main>
  )
}

export default TaskDetails