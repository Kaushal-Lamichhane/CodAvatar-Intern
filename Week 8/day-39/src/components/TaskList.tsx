import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useMutation, useQuery } from "@apollo/client/react";

import { GET_TASKS } from "../graphql/taskQueries";
import { DELETE_TASK } from "../graphql/taskMutations";
import type { Task } from "../types/task";
import TaskForm from "./TaskForm";

type TaskStatus = "OPEN" | "IN_PROGRESS" | "DONE";
type TaskPriority = "LOW" | "NORMAL" | "HIGH";

interface TasksData {
  tasks: {
    items: Task[];
    total: number;
  };
}

const PAGE_SIZE_MIN = 1;
const PAGE_SIZE_MAX = 50;

function boundedNumber(value: string | null, fallback: number, min: number, max: number) {
  const parsed = Number(value);

  if (!Number.isInteger(parsed)) return fallback;
  return Math.min(max, Math.max(min, parsed));
}

export default function TaskList() {
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();

  // Read pagination and filters from the URL so they survive refreshes.
  const page = boundedNumber(searchParams.get("page"), 1, 1, Number.MAX_SAFE_INTEGER);
  const limit = boundedNumber(searchParams.get("limit"), 10, PAGE_SIZE_MIN, PAGE_SIZE_MAX);

  const rawStatus = searchParams.get("status");
  const status: TaskStatus | undefined =
    rawStatus === "OPEN" || rawStatus === "IN_PROGRESS" || rawStatus === "DONE"
      ? rawStatus
      : undefined;

  const rawPriority = searchParams.get("priority");
  const priority: TaskPriority | undefined =
    rawPriority === "LOW" || rawPriority === "NORMAL" || rawPriority === "HIGH"
      ? rawPriority
      : undefined;

  const variables = {
    limit,
    offset: (page - 1) * limit,
    status,
    priority,
  };

  const { data, loading, error, refetch } = useQuery<TasksData>(GET_TASKS, {
    variables,
    fetchPolicy: "cache-and-network",
    notifyOnNetworkStatusChange: true,
  });

  const [deleteTask, { loading: deleting }] = useMutation(DELETE_TASK, {
    refetchQueries: [{ query: GET_TASKS, variables }],
    awaitRefetchQueries: true,
  });

  // Update URL state. Any filter or page-size change returns to page 1.
  function updateUrl(changes: Record<string, string | null>, resetPage = false) {
    const nextParams = new URLSearchParams(searchParams);

    if (resetPage) nextParams.set("page", "1");

    for (const [key, value] of Object.entries(changes)) {
      if (value === null || value === "") nextParams.delete(key);
      else nextParams.set(key, value);
    }

    setSearchParams(nextParams);
  }

  async function handleDelete(id: string) {
    try {
      await deleteTask({ variables: { id } });
    } catch (deleteError) {
      console.error("Delete failed:", deleteError);
    }
  }

  const tasks = data?.tasks.items ?? [];
  const total = data?.tasks.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / limit));

  if (loading && !data) return <p>Loading tasks...</p>;
  if (error && !data) return <p role="alert">Error: {error.message}</p>;

  return (
    <section className="space-y-4">
      <TaskForm
        task={editingTask ?? undefined}
        onCancel={() => setEditingTask(null)}
        onSaved={() => {
          setEditingTask(null);
          // Refresh the currently selected page and filters after saving.
          void refetch();
        }}
      />

      <div className="flex flex-wrap gap-3">
        <label className="flex items-center gap-2">
          Status
          <select
            value={status ?? ""}
            onChange={(event) =>
              updateUrl({ status: event.target.value || null }, true)
            }
            className="rounded-lg border border-blue-500 bg-blue-50 px-3 py-2 text-gray-900 shadow-sm outline-none transition focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            <option value="">All statuses</option>
            <option value="OPEN">Open</option>
            <option value="IN_PROGRESS">In progress</option>
            <option value="DONE">Done</option>
          </select>
        </label>

        <label className="flex items-center gap-2">
          Priority
          <select
            value={priority ?? ""}
            onChange={(event) =>
              updateUrl({ priority: event.target.value || null }, true)
            }
            className="rounded border p-2"
          >
            <option value="">All priorities</option>
            <option value="LOW">Low</option>
            <option value="NORMAL">Normal</option>
            <option value="HIGH">High</option>
          </select>
        </label>

        <label className="flex items-center gap-2">
          Page size
          <select
            value={String(limit)}
            onChange={(event) => updateUrl({ limit: event.target.value }, true)}
            className="rounded border p-2"
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
          </select>
        </label>
      </div>

      <h2 className="text-xl font-bold">My Tasks ({total})</h2>

      {loading && <p aria-live="polite">Updating tasks...</p>}
      {error && <p role="alert">Could not refresh tasks: {error.message}</p>}

      {tasks.length === 0 ? (
        <p>No tasks found. Try changing the filters or create a task.</p>
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => (
            <article
              key={task.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4"
            >
              <div>
                <h3 className="font-semibold">{task.title}</h3>
                <p className="text-sm text-gray-600">
                  {task.priority} · {task.status}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setEditingTask(task)}
                  className="rounded border px-3 py-1"
                >
                  Edit
                </button>

                <button
                  type="button"
                  disabled={deleting}
                  onClick={() => handleDelete(task.id)}
                  className="rounded bg-red-600 px-3 py-1 text-white disabled:opacity-50"
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <nav aria-label="Task pagination" className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={page <= 1 || loading}
          onClick={() => updateUrl({ page: String(page - 1) })}
          className="rounded border px-3 py-2 disabled:opacity-50"
        >
          Previous
        </button>

        <span aria-live="polite">
          Page {page} of {totalPages}
        </span>

        <button
          type="button"
          disabled={page >= totalPages || loading}
          onClick={() => updateUrl({ page: String(page + 1) })}
          className="rounded border px-3 py-2 disabled:opacity-50"
        >
          Next
        </button>
      </nav>
    </section>
  );
}