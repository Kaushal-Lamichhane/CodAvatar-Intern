
import { useState } from 'react'
import TaskForm from './components/TaskForm'
import TaskTable from './components/TaskTable'
import { initialTasks, type Task } from './data/tasks'

function App() {
  // Keep the task list in the parent so both components can use it.
  const [tasks, setTasks] = useState<Task[]>(initialTasks)

  function handleAddTask(title: string) {
    const newTask: Task = {
      id: tasks.length > 0
        ? Math.max(...tasks.map((task) => task.id)) + 1
        : 1,
      title,
      status: 'OPEN',
      priority: 'NORMAL',
    }

    // Add the new task without mutating the existing array.
    setTasks((previousTasks) => [...previousTasks, newTask])
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-5xl space-y-8">
        <header>
          <h1 className="text-3xl font-bold text-gray-900">
            TaskFlow
          </h1>
          <p className="mt-2 text-gray-600">
            Manage your tasks with a simple dashboard.
          </p>
        </header>

        <TaskForm onAddTask={handleAddTask} />

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-800">
            Your Tasks ({tasks.length})
          </h2>

          <TaskTable tasks={tasks} />
        </section>
      </div>
    </main>
  )
}

export default App
