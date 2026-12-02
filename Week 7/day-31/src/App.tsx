import { useEffect, useState } from "react";
import { getTasks } from "./api/taskApi";
import type { TaskState } from "./types/taskState";

function App() {
  const [retryCount, setRetryCount] = useState(0);

  const [taskState, setTaskState] = useState<TaskState>({
    status: "loading",
  });

  useEffect(() => {
    const controller = new AbortController();

    async function loadTasks() {
      setTaskState({ status: "loading" });

      try {
        const tasks = await getTasks(controller.signal);

        setTaskState({
          status: "success",
          tasks,
        });
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }

        setTaskState({
          status: "error",
          message:
            error instanceof Error ? error.message : "Something went wrong.",
        });
      }
    }

    loadTasks();

    return () => {
      controller.abort();
    };
  }, [retryCount]);

  return (
    <main className="min-h-screen bg-gray-100 p-6 text-gray-900">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-3xl font-bold">TaskFlow</h1>

        {taskState.status === "loading" && <p>Loading tasks...</p>}

        {taskState.status === "error" && (
          <div className="rounded-lg bg-white p-4 shadow">
            <p className="mb-3 text-red-600">
              Error: {taskState.message}
            </p>

            <button
              onClick={() => setRetryCount((count) => count + 1)}
              className="rounded bg-blue-600 px-4 py-2 text-white"
            >
              Retry
            </button>
          </div>
        )}

        {taskState.status === "success" && (
          <>
            {taskState.tasks.length === 0 ? (
              <p>No tasks found.</p>
            ) : (
              <div className="space-y-4">
                {taskState.tasks.map((task) => (
                  <article
                    key={task.id}
                    className="rounded-lg bg-white p-4 shadow"
                  >
                    <h2 className="text-lg font-semibold">
                      {task.title}
                    </h2>

                    <p className="text-gray-600">
                      {task.description}
                    </p>

                    <p className="mt-2 text-sm">
                      Status: {task.status} | Priority: {task.priority}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}

export default App;