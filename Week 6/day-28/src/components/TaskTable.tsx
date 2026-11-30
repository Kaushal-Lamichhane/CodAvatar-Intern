
import type { Task } from '../data/tasks'

type TaskTableProps = {
  tasks: Task[]
}

function TaskTable({ tasks }: TaskTableProps) {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-gray-200">
      <table className="w-full min-w-150 text-left text-sm">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th scope="col" className="px-4 py-3">ID</th>
            <th scope="col" className="px-4 py-3">Task Title</th>
            <th scope="col" className="px-4 py-3">Status</th>
            <th scope="col" className="px-4 py-3">Priority</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200">
          {tasks.map((task) => (
            <tr key={task.id} className="bg-white hover:bg-gray-50">
              <td className="px-4 py-3">{task.id}</td>

              {/* Allow long titles to wrap instead of overflowing. */}
              <td className="max-w-xs whitespace-normal wrap-break-words px-4 py-3">
                {task.title}
              </td>

              <td className="whitespace-nowrap px-4 py-3">
                {task.status}
              </td>

              <td className="whitespace-nowrap px-4 py-3">
                {task.priority}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {tasks.length === 0 && (
        <p className="bg-white p-5 text-center text-gray-500">
          No tasks available.
        </p>
      )}
    </div>
  )
}

export default TaskTable
