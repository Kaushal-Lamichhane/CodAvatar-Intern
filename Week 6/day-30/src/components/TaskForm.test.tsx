import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TaskForm from './TaskForm'

describe('TaskForm', () => {
  it('shows an error when the title is shorter than 5 characters', async () => {
    const user = userEvent.setup()
    const onAddTask = vi.fn()

    render(<TaskForm onAddTask={onAddTask} />)

    await user.type(
      screen.getByLabelText(/create a new task/i),
      'ABC',
    )

    await user.click(
      screen.getByRole('button', { name: /add task/i }),
    )

    expect(
      screen.getByRole('alert'),
    ).toHaveTextContent(/between 5 and 80 characters/i)

    expect(onAddTask).not.toHaveBeenCalled()
  })

  it('creates a task when the title is valid', async () => {
    const user = userEvent.setup()
    const onAddTask = vi.fn()

    render(<TaskForm onAddTask={onAddTask} />)

    await user.type(
      screen.getByLabelText(/create a new task/i),
      'Prepare review report',
    )

    await user.click(
      screen.getByRole('button', { name: /add task/i }),
    )

    expect(onAddTask).toHaveBeenCalledWith(
      'Prepare review report',
    )

    expect(screen.getByRole('status')).toHaveTextContent(
      /created successfully/i,
    )
  })
})