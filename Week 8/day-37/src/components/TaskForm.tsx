
import { useState } from "react";
import { useMutation } from "@apollo/client/react";

import { CREATE_TASK, UPDATE_TASK } from "../graphql/taskMutations";
import { GET_TASKS } from "../graphql/taskQueries";
import type { Task, TaskInput } from "../types/task";

interface TaskFormProps {
  task?: Task;
  onCancel?: () => void;
  onSaved?: () => void;
}

export default function TaskForm({ task, onCancel, onSaved }: TaskFormProps) {
  const [errorMessage, setErrorMessage] = useState("");
  const [title, setTitle] = useState(task?.title ?? "");
  const [titleTouched, setTitleTouched] = useState(false);

  const [priority, setPriority] = useState<TaskInput["priority"]>(
    task?.priority ?? "NORMAL",
  );

  const [status, setStatus] = useState<TaskInput["status"]>(
    task?.status ?? "OPEN",
  );

  const [createTask, { loading: creating }] = useMutation(CREATE_TASK);
  const [updateTask, { loading: updating }] = useMutation(UPDATE_TASK);

  const loading = creating || updating;
  const trimmedTitle = title.trim();

  const titleError =
    trimmedTitle.length === 0
      ? "Task title is required."
      : trimmedTitle.length < 5
        ? "Title must contain at least 5 characters."
        : trimmedTitle.length > 80
          ? "Title cannot exceed 80 characters."
          : "";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTitleTouched(true);

    if (titleError) return;

    const input: TaskInput = {
      title: trimmedTitle,
      priority,
      status,
    };

    setErrorMessage("");

    try {
      if (task) {
        await updateTask({
          variables: { id: task.id, input },
          refetchQueries: [
            { query: GET_TASKS, variables: { limit: 20, offset: 0 } },
          ],
          awaitRefetchQueries: true,
        });
      } else {
        await createTask({
          variables: { input },
          refetchQueries: [
            { query: GET_TASKS, variables: { limit: 20, offset: 0 } },
          ],
          awaitRefetchQueries: true,
        });
      }

      setTitle("");
      setTitleTouched(false);
      onSaved?.();
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-busy={loading}
      className="space-y-3 rounded-lg border p-4"
    >
      <h2 className="text-lg font-semibold">
        {task ? "Edit Task" : "Create Task"}
      </h2>

      <div className="space-y-1">
        <label htmlFor="task-title" className="block font-medium">
          Task title
        </label>

        <input
          id="task-title"
          type="text"
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
            setErrorMessage("");
          }}
          onBlur={() => setTitleTouched(true)}
          placeholder="Enter task title"
          minLength={5}
          maxLength={80}
          required
          aria-invalid={titleTouched && Boolean(titleError)}
          aria-describedby="title-help title-error"
          className="w-full rounded border p-2"
        />

        <p id="title-help" className="text-sm text-gray-600">
          Enter between 5 and 80 characters.
        </p>

        {titleTouched && titleError && (
          <p id="title-error" role="alert" className="text-sm text-red-600">
            {titleError}
          </p>
        )}
      </div>

      <div className="space-y-1">
        <label htmlFor="task-priority" className="block font-medium">
          Priority
        </label>
        <select
          id="task-priority"
          value={priority}
          onChange={(event) =>
            setPriority(event.target.value as TaskInput["priority"])
          }
          className="w-full rounded border p-2"
        >
          <option value="LOW">Low</option>
          <option value="NORMAL">Normal</option>
          <option value="HIGH">High</option>
        </select>
      </div>

      <div className="space-y-1">
        <label htmlFor="task-status" className="block font-medium">
          Status
        </label>
        <select
          id="task-status"
          value={status}
          onChange={(event) =>
            setStatus(event.target.value as TaskInput["status"])
          }
          className="w-full rounded border p-2"
        >
          <option value="OPEN">Open</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="DONE">Done</option>
        </select>
      </div>

      {errorMessage && (
        <p role="alert" className="text-sm text-red-600">
          Could not save task: {errorMessage}
        </p>
      )}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={loading || !trimmedTitle || Boolean(titleError)}
          className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
        >
          {loading ? "Saving..." : task ? "Update Task" : "Create Task"}
        </button>

        {task && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded border px-4 py-2"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
