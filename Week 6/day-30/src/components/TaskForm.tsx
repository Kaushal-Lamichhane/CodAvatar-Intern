import { useState, type FormEvent } from 'react'

type TaskFormProps = {
  onAddTask: (title: string) => void
}

function TaskForm({ onAddTask }: TaskFormProps) {
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedTitle = title.trim()

    // Validate the title before creating a task.
    if (trimmedTitle.length < 5 || trimmedTitle.length > 80) {
      setError('Task title must be between 5 and 80 characters.')
      setSuccess('')
      return
    }

    onAddTask(trimmedTitle)

    setTitle('')
    setError('')
    setSuccess('Task created successfully.')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 rounded-xl border border-slate-200 bg-white p-4"
      noValidate
    >
      <label
        htmlFor="task-title"
        className="block text-sm font-semibold text-slate-800"
      >
        Create a new task
      </label>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="task-title"
          value={title}
          onChange={(event) => {
            setTitle(event.target.value)
            setError('')
            setSuccess('')
          }}
          placeholder="Enter a task title"
          aria-describedby={error ? 'title-error' : undefined}
          aria-invalid={Boolean(error)}
          className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        />

        <button
          type="submit"
          className="rounded-lg bg-blue-700 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        >
          Add task
        </button>
      </div>

      {error && (
        <p
          id="title-error"
          role="alert"
          className="text-sm text-red-700"
        >
          {error}
        </p>
      )}

      {success && (
        <p
          role="status"
          className="text-sm text-green-700"
        >
          {success}
        </p>
      )}

      <p className="text-xs text-slate-500">
        Use between 5 and 80 characters.
      </p>
    </form>
  )
}

export default TaskForm