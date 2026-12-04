
import { useState } from "react";
import { useMutation, useQuery } from "@apollo/client/react";

import { GET_TASKS } from "../graphql/taskQueries";
import { DELETE_TASK } from "../graphql/taskMutations";
import type { Task } from "../types/task";
import TaskForm from "./TaskForm";

interface TasksData {
  tasks: {
    items: Task[];
    total: number;
  };
}

export default function TaskList() {
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const { data, loading, error } = useQuery<TasksData>(GET_TASKS, {
    variables: { limit: 20, offset: 0 },
    fetchPolicy: "cache-and-network",
  });

  const [deleteTask, { loading: deleting }] = useMutation(DELETE_TASK, {
    refetchQueries: [
      { query: GET_TASKS, variables: { limit: 20, offset: 0 } },
    ],
    awaitRefetchQueries: true,
  });

  async function handleDelete(id: string) {
    try {
      await deleteTask({ variables: { id } });
    } catch (error) {
      console.error("Delete failed:", error);
    }
  }

  if (loading && !data) return <p>Loading tasks...</p>;
  if (error) return <p role="alert">Error: {error.message}</p>;

  const tasks = data?.tasks.items ?? [];

  return (
    <section className="space-y-4">
      <TaskForm
        task={editingTask ?? undefined}
        onCancel={() => setEditingTask(null)}
        onSaved={() => setEditingTask(null)}
      />

      <h2 className="text-xl font-bold">
        My Tasks ({data?.tasks.total ?? 0})
      </h2>

      {tasks.length === 0 ? (
        <p>No tasks found. Create your first task!</p>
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
    </section>
  );
}
