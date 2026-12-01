import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import type { Task } from '../types/task'

type DashboardProps = {
  tasks: Task[]
  onAddTask: (title: string) => void
}

function Dashboard({ tasks, onAddTask }: DashboardProps) {
  const [searchParams, setSearchParams] = useSearchParams()
  const [darkMode, setDarkMode] = useState(false)

  // Read filter values from the URL.
  const searchQuery = searchParams.get('q') ?? ''
  const requestedStatus = searchParams.get('status') ?? 'ALL'

  const statusFilter =
    requestedStatus === 'OPEN' ||
    requestedStatus === 'IN_PROGRESS' ||
    requestedStatus === 'DONE'
      ? requestedStatus
      : 'ALL'

  function updateFilters(query: string, status: string) {
    const nextParams = new URLSearchParams()

    // Only add parameters that have meaningful values.
    if (query.trim()) {
      nextParams.set('q', query)
    }

    if (status !== 'ALL') {
      nextParams.set('status', status)
    }

    // Replace the current history entry while typing.
    setSearchParams(nextParams, { replace: true })
  }

// Cache the filtering result while its dependencies remain unchanged.
const filteredTasks = useMemo(() => {
  return tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase())

    const matchesStatus =
      statusFilter === 'ALL' || task.status === statusFilter

    return matchesSearch && matchesStatus
  })
}, [tasks, searchQuery, statusFilter])

  // Display only the first 20 matches to keep the page manageable.
  const visibleTasks = filteredTasks.slice(0, 20)

  return (
    <main
      className={`min-h-screen transition-colors ${
        darkMode
          ? 'bg-slate-900 text-white'
          : 'bg-slate-50 text-slate-900'
      }`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        <section className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">
              Task Dashboard
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage and review your tasks.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setDarkMode((current) => !current)}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            {darkMode ? 'Light mode' : 'Dark mode'}
          </button>
        </section>

        <TaskForm onAddTask={onAddTask} />

        <section
          aria-label="Task filters"
          className="flex flex-col gap-3 sm:flex-row"
        >
          <label className="flex-1">
            <span className="mb-1 block text-sm font-medium">
              Search tasks
            </span>

            <input
              type="search"
              value={searchQuery}
              onChange={(event) =>
                updateFilters(event.target.value, statusFilter)
              }
              placeholder="Search by task title..."
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            />
          </label>

          <label>
            <span className="mb-1 block text-sm font-medium">
              Filter by status
            </span>

            <select
              value={statusFilter}
              onChange={(event) =>
                updateFilters(searchQuery, event.target.value)
              }
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:w-48"
            >
              <option value="ALL">All statuses</option>
              <option value="OPEN">Open</option>
              <option value="IN_PROGRESS">In progress</option>
              <option value="DONE">Done</option>
            </select>
          </label>
        </section>

        <section aria-live="polite">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">
              Tasks
            </h2>

            <p className="text-sm text-slate-500">
              {filteredTasks.length} matching tasks
            </p>
          </div>

          <TaskList tasks={visibleTasks} />

          {filteredTasks.length > 20 && (
            <p className="mt-4 text-center text-sm text-slate-500">
              Showing 20 of {filteredTasks.length} matching tasks.
            </p>
          )}
        </section>
      </div>
    </main>
  )
}

export default Dashboard