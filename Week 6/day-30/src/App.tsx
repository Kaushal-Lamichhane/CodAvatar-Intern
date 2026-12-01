
import { Profiler, useState } from 'react'
import {
  BrowserRouter,
  Route,
  Routes,
} from 'react-router-dom'

import ErrorBoundary from './components/ErrorBoundary'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import TaskDetails from './pages/TaskDetails'
import NotFound from './pages/NotFound'

import { initialTasks } from './data/initialTasks'
import type { Task } from './types/task'

function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)

  function handleAddTask(title: string) {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      description: 'New task created from the dashboard.',
      status: 'OPEN',
      priority: 'NORMAL',
    }

    setTasks((currentTasks) => [newTask, ...currentTasks])
  }

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Header />

        <Routes>
          <Route
            path="/"
            element={
              <Profiler
                id="TaskDashboard"
                onRender={(id, phase, actualDuration, baseDuration) => {
                  console.log(`${id} ${phase}`)
                  console.log(
                    `Actual duration: ${actualDuration.toFixed(3)} ms`
                  )
                  console.log(
                    `Base duration: ${baseDuration.toFixed(3)} ms`
                  )
                }}
              >
                <Dashboard
                  tasks={tasks}
                  onAddTask={handleAddTask}
                />
              </Profiler>
            }
          />

          <Route
            path="/tasks/:taskId"
            element={<TaskDetails tasks={tasks} />}
          />

          <Route
            path="*"
            element={<NotFound />}
          />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  )
}

export default App
  