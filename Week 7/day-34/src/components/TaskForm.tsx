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
  const [priority, setPriority] = useState<TaskInput["priority"]>(
    task?.priority ?? "NORMAL",
  );
  const [status, setStatus] = useState<TaskInput["status"]>(
    task?.status ?? "OPEN",
  );

  const [createTask, { loading: creating }] = useMutation(CREATE_TASK);
  const [updateTask, { loading: updating }] = useMutation(UPDATE_TASK);

  const loading = creating || updating;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const input: TaskInput = {
      title: title.trim(),
      priority,
      status,
    };

    if (input.title.length < 5 || input.title.length > 80) {
      return;
    }

    setErrorMessage("");

    try {
      if (task) {
        await updateTask({
          variables: {
            id: task.id,
            input,
          },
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
      onSaved?.();
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-lg border p-4">
      <h2 className="text-lg font-semibold">
        {task ? "Edit Task" : "Create Task"}
      </h2>

      <input
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Enter task title"
        minLength={5}
        maxLength={80}
        required
        className="w-full rounded border p-2"
      />

      <select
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

      <select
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

      {errorMessage && (
        <p role="alert" className="text-sm text-red-600">
          {errorMessage}
        </p>
      )}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={loading || title.trim().length < 5}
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
