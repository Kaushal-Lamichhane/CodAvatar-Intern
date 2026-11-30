
import { useState, type FormEvent } from 'react'
import Input from './Input'
import Button from './Button'
import Alert from './Alert'

type TaskFormProps = {
  onAddTask: (title: string) => void
}

function TaskForm({ onAddTask }: TaskFormProps) {
  const [title, setTitle] = useState('')
  const [success, setSuccess] = useState(false)

  // Remove unnecessary spaces before validating.
  const trimmedTitle = title.trim()

  // Task titles must contain between 5 and 80 characters.
  const isValid =
    trimmedTitle.length >= 5 && trimmedTitle.length <= 80

  // Display an error after the user starts entering a title.
  const error =
    title.length > 0 && !isValid
      ? trimmedTitle.length < 5
        ? 'Title must contain at least 5 characters.'
        : 'Title cannot exceed 80 characters.'
      : undefined

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Prevent the browser from refreshing the page.
    event.preventDefault()

    if (!isValid) return

    // Send the valid title to the parent component.
    onAddTask(trimmedTitle)

    // Reset the form after successful submission.
    setTitle('')
    setSuccess(true)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-lg space-y-4 rounded-lg border border-gray-200 bg-white p-5 shadow-sm"
    >
      <h2 className="text-xl font-semibold text-gray-800">
        Create New Task
      </h2>

      <Input
        id="task-title"
        label="Task Title"
        value={title}
        onChange={(value) => {
          setTitle(value)
          setSuccess(false)
        }}
        placeholder="Enter your task title..."
        error={error}
      />

      <p className="text-xs text-gray-500">
        {trimmedTitle.length}/80 characters (minimum 5)
      </p>

      <Button type="submit" disabled={!isValid}>
        Create Task
      </Button>

      {success && (
        <Alert
          message="Task created successfully!"
          type="success"
        />
      )}
    </form>
  )
}

export default TaskForm
